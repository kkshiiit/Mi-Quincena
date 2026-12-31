package ar.miquincena;

import android.app.Activity;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Resources;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.DashPathEffect;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Widgets de la pantalla principal. No calcula nada: la app le deja escrito qué mostrar cada día
 * (app/js/09-widgets.js, setWidget) y acá se elige el cuadro de hoy y se dibuja.
 *
 * Los cuatro tamaños comparten esta clase; el dibujo depende del lugar real que le da la pantalla.
 * Después de cambiar este archivo: scripts/nativo.sh, que lo pasa a android/smali.
 */
public class QuincenaWidget extends AppWidgetProvider {
    static final String TIC = "ar.miquincena.WIDGET";
    static final String DATOS = "widget-data";
    static final int MINI = 0, CHICO = 1, ANCHO = 2, GRANDE = 3;
    static final String[] NOMBRE = {"mini", "chico", "ancho", "grande"};
    static final int[][] MEDIDA = {{340, 76}, {164, 164}, {340, 164}, {340, 344}};
    static final int INMUTABLE = 0x04000000; // PendingIntent.FLAG_IMMUTABLE

    int tipo() {
        return ANCHO;
    }

    static Class<?> clase(int t) {
        return t == MINI ? WidgetMini.class : t == CHICO ? WidgetChico.class : t == GRANDE ? WidgetGrande.class : WidgetAncho.class;
    }

    // --- Lo que llama Android -------------------------------------------------------------------------------

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i == null ? null : i.getAction();
        if (TIC.equals(a) || Intent.ACTION_TIME_CHANGED.equals(a) || Intent.ACTION_TIMEZONE_CHANGED.equals(a)) todos(c);
        else super.onReceive(c, i);
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        JSONObject d = datos(c);
        for (int id : ids) pintar(c, m, id, tipo(), d);
        programar(c);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) {
        pintar(c, m, id, tipo(), datos(c));
    }

    // --- Lo que llama la app (MainActivity$Bridge) ------------------------------------------------------------

    /** Guarda lo que hay que mostrar y actualiza los widgets que ya están puestos. */
    static void guardar(Context c, String json) {
        try {
            new JSONObject(json);
            prefs(c).edit().putString(DATOS, json).commit();
            todos(c);
        } catch (Exception e) {
        }
    }

    /** Pide a la pantalla principal que agregue un widget. "ok" si mostró su cuadro de confirmación. */
    static String agregar(Context c, String nombre) {
        try {
            int t = ANCHO;
            for (int i = 0; i < NOMBRE.length; i++) if (NOMBRE[i].equals(nombre)) t = i;
            AppWidgetManager m = AppWidgetManager.getInstance(c);
            if (m.isRequestPinAppWidgetSupported() && m.requestPinAppWidget(new ComponentName(c, clase(t)), null, null)) return "ok";
        } catch (Exception e) {
        }
        return "no";
    }

    /** Colores del fondo de pantalla (Android 12 o más nuevo), para que la vista previa coincida con el widget. */
    static String info(Context c) {
        try {
            JSONObject o = new JSONObject();
            JSONObject t = colores(c);
            if (t != null) o.put("colores", t);
            return o.toString();
        } catch (Exception e) {
            return "{}";
        }
    }

    /** Qué pidió el toque que abrió la app ("new" o nada). Se lee una sola vez. */
    static String accion(Activity a) {
        Intent i = a.getIntent();
        String s = i == null ? null : i.getStringExtra("accion");
        if (s == null) return "";
        i.removeExtra("accion");
        return s;
    }

    /** Un toque en el widget con la app ya abierta. */
    static void otraVez(MainActivity a, Intent i) {
        a.setIntent(i);
        if (i != null && i.hasExtra("accion")) a.js("window.atajo&&atajo()");
    }

    // --- Dibujo -------------------------------------------------------------------------------------------------

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("miquincena", 0);
    }

    static JSONObject datos(Context c) {
        try {
            return new JSONObject(prefs(c).getString(DATOS, "{}"));
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    static void todos(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        JSONObject d = datos(c);
        boolean hay = false;
        for (int t = 0; t < 4; t++)
            for (int id : m.getAppWidgetIds(new ComponentName(c, clase(t)))) {
                pintar(c, m, id, t, d);
                hay = true;
            }
        if (hay) programar(c);
    }

    /** Pasada la medianoche, cuando el teléfono esté despierto: no lo despierta ni gasta batería. */
    static void programar(Context c) {
        try {
            Calendar k = Calendar.getInstance();
            k.add(Calendar.DATE, 1);
            k.set(Calendar.HOUR_OF_DAY, 0);
            k.set(Calendar.MINUTE, 0);
            k.set(Calendar.SECOND, 20);
            PendingIntent p = PendingIntent.getBroadcast(c, 9, new Intent(c, WidgetAncho.class).setAction(TIC), PendingIntent.FLAG_UPDATE_CURRENT | INMUTABLE);
            ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).set(AlarmManager.RTC, k.getTimeInMillis(), p);
        } catch (Exception e) {
        }
    }

    /** El cuadro de hoy; si la app hace mucho que no se abre, el último que dejó preparado. */
    static JSONObject cuadro(JSONObject d) {
        JSONArray l = d.optJSONArray("cuadros");
        if (l == null || l.length() == 0) return null;
        String hoy = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
        JSONObject x = l.optJSONObject(0);
        for (int i = 0; i < l.length(); i++) {
            JSONObject y = l.optJSONObject(i);
            if (y != null && y.optString("d").compareTo(hoy) <= 0) x = y;
        }
        return x;
    }

    static int forma(int tipo, int w, int h) {
        if (w <= 0 || h <= 0) return tipo;
        if (h < 120) return MINI;
        if (w < 230) return CHICO;
        return h < 270 ? ANCHO : GRANDE;
    }

    static void pintar(Context c, AppWidgetManager m, int id, int tipo, JSONObject d) {
        try {
            Bundle o = m.getAppWidgetOptions(id);
            int w = o == null ? 0 : o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH),
                h = o == null ? 0 : o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
            m.updateAppWidget(id, vista(c, forma(tipo, w, h), w > 0 ? w : MEDIDA[tipo][0], d));
        } catch (Exception e) {
        }
    }

    static RemoteViews vista(Context c, int f, int w, JSONObject d) {
        JSONObject q = cuadro(d), col = d.optJSONObject("colores");
        if ("fondo".equals(d.optString("look"))) {
            JSONObject t = colores(c);
            if (t != null && col != null) {
                poner(col, "bg", t.optString("bg"));
                poner(col, "ink", t.optString("ink"));
                poner(col, "mu", t.optString("mu"));
                poner(col, "ac", t.optString("ac"));
                poner(col, "on", t.optString("on"));
                poner(col, "off", t.optString("off"));
            }
        }
        int bg = color(col, "bg", 0xff1b1816), ink = color(col, "ink", 0xfff3ece0), mu = color(col, "mu", 0xffc9bfb2),
            ac = color(col, "ac", 0xffff616d), on = color(col, "on", 0xff1b1b1b);
        RemoteViews v = new RemoteViews(c.getPackageName(), res(c, "widget_" + NOMBRE[f], "layout"));
        v.setInt(res(c, "w_fondo", "id"), "setColorFilter", bg);
        v.setInt(res(c, "w_fondo", "id"), "setImageAlpha", Math.round(d.optInt("alpha", 100) * 2.55f));
        v.setOnClickPendingIntent(res(c, "w_todo", "id"), abrir(c, null));

        boolean vacio = q == null, horas = !vacio && d.optBoolean("hours", true), dias = !vacio && d.optBoolean("days", true),
            pago = !vacio && d.optBoolean("pay", true), mas = d.optBoolean("plus", true) && !(f == MINI && w < 170);
        String titulo = vacio ? "Mi Quincena" : q.optString(f == CHICO ? "titulo" : "largo"),
            monto = vacio ? "Abrir la app" : q.optString(f == CHICO ? "corto" : "monto");
        texto(c, v, "w_titulo", titulo, mu, true);
        texto(c, v, "w_monto", monto, ink, true);

        v.setViewVisibility(res(c, "w_mas", "id"), mas ? View.VISIBLE : View.GONE);
        if (mas) {
            v.setInt(res(c, "w_mas_fondo", "id"), "setColorFilter", ac);
            v.setInt(res(c, "w_mas_cruz", "id"), "setColorFilter", on);
            v.setOnClickPendingIntent(res(c, "w_mas", "id"), abrir(c, "new"));
            if (f == CHICO || f == GRANDE) v.setTextColor(res(c, "w_mas_texto", "id"), on);
        }
        if (f == MINI) v.setViewVisibility(res(c, "w_sello", "id"), w < 230 ? View.GONE : View.VISIBLE);
        if (f == CHICO) {
            texto(c, v, "w_horas", vacio ? "" : q.optString("renglon2"), mu, horas);
            texto(c, v, "w_cobro", vacio ? "" : q.optString("cobro"), ink, pago);
        }
        if (f == ANCHO) texto(c, v, "w_horas", vacio ? "" : q.optString("renglon"), mu, horas);
        if (f == GRANDE) {
            v.setViewVisibility(res(c, "w_tres", "id"), horas ? View.VISIBLE : View.GONE);
            String[] k = {"jornadas", "horas", "extras"};
            for (int i = 0; i < 3 && horas; i++) {
                v.setTextColor(res(c, "w_l" + i, "id"), mu);
                texto(c, v, "w_n" + i, q.optString(k[i]), ink, true);
            }
        }
        if (f == ANCHO || f == GRANDE) {
            int r = res(c, "w_dias", "id");
            v.setViewVisibility(r, dias ? View.VISIBLE : View.GONE);
            if (dias) {
                v.setImageViewBitmap(r, grilla(c, f == GRANDE, w - (f == GRANDE ? 36 : 32), q, col, ink, mu, ac, on));
                v.setContentDescription(r, q.optString("voz"));
            }
        }
        return v;
    }

    static void texto(Context c, RemoteViews v, String id, String t, int color, boolean ver) {
        int r = res(c, id, "id");
        v.setViewVisibility(r, ver && t.length() > 0 ? View.VISIBLE : View.GONE);
        v.setTextViewText(r, t);
        v.setTextColor(r, color);
    }

    /** Los días de la quincena: una tira de cuadraditos (ancho) o dos filas con el número (grande). */
    static Bitmap grilla(Context c, boolean grande, int anchoDp, JSONObject q, JSONObject col, int ink, int mu, int ac, int on) {
        String s = q.optString("dias");
        float e = c.getResources().getDisplayMetrics().density;
        int n = Math.max(1, s.length()), cols = grande ? 8 : n, filas = grande ? (n + 7) / 8 : 1;
        float hueco = (grande ? 6 : 4) * e, alto = (grande ? 34 : 16) * e, borde = 2 * e;
        int W = Math.max(1, Math.round(anchoDp * e)), H = Math.round(filas * alto + (filas - 1) * hueco + 2 * borde);
        float lado = (W - 2 * borde - hueco * (cols - 1)) / cols, radio = (grande ? 10 : 5) * e;
        int warn = color(col, "warn", 0xffffd36b), off = color(col, "off", 0xff3a342f), n0 = q.optInt("n0", 1);
        Bitmap b = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888);
        Canvas g = new Canvas(b);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setTextAlign(Paint.Align.CENTER);
        p.setTypeface(Typeface.create("sans-serif", Typeface.BOLD));
        p.setTextSize(13 * e);
        for (int i = 0; i < s.length(); i++) {
            char k = Character.toLowerCase(s.charAt(i));
            boolean hoy = k != s.charAt(i);
            float x = borde + (i % cols) * (lado + hueco), y = borde + (i / cols) * (alto + hueco);
            RectF r = new RectF(x, y, x + lado, y + alto);
            if (k == 'f') {
                r.inset(e, e);
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeWidth(2 * e);
                p.setPathEffect(new DashPathEffect(new float[] {4 * e, 3 * e}, 0));
                p.setColor(warn);
                g.drawRoundRect(r, radio, radio, p);
                p.setPathEffect(null);
            } else {
                p.setStyle(Paint.Style.FILL);
                p.setColor(k == 't' ? ac : off);
                g.drawRoundRect(r, radio, radio, p);
            }
            if (hoy) {
                RectF z = new RectF(x - e, y - e, x + lado + e, y + alto + e);
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeWidth(2 * e);
                p.setColor(ink);
                g.drawRoundRect(z, radio + e, radio + e, p);
            }
            if (grande) {
                p.setStyle(Paint.Style.FILL);
                p.setColor(k == 't' ? on : k == 'f' ? warn : mu);
                g.drawText(String.valueOf(n0 + i), x + lado / 2, y + alto / 2 - (p.ascent() + p.descent()) / 2, p);
            }
        }
        return b;
    }

    static PendingIntent abrir(Context c, String accion) {
        Intent i = new Intent(c, MainActivity.class).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (accion != null) i.putExtra("accion", accion);
        return PendingIntent.getActivity(c, accion == null ? 1 : 2, i, PendingIntent.FLAG_UPDATE_CURRENT | INMUTABLE);
    }

    static JSONObject colores(Context c) {
        if (Build.VERSION.SDK_INT < 31) return null;
        try {
            JSONObject o = new JSONObject();
            String[][] k = {{"bg", "accent1_100"}, {"ink", "accent1_900"}, {"mu", "neutral2_700"}, {"ac", "accent1_600"}, {"on", "accent1_0"}, {"off", "accent1_200"}};
            for (String[] x : k) {
                int id = c.getResources().getIdentifier("system_" + x[1], "color", "android");
                if (id == 0) return null;
                o.put(x[0], String.format(Locale.US, "#%06x", c.getColor(id) & 0xffffff));
            }
            return o;
        } catch (Exception e) {
            return null;
        }
    }

    static void poner(JSONObject o, String k, String v) {
        try {
            o.put(k, v);
        } catch (Exception e) {
        }
    }

    static int color(JSONObject o, String k, int si) {
        try {
            return Color.parseColor(o.getString(k));
        } catch (Exception e) {
            return si;
        }
    }

    static int res(Context c, String nombre, String tipo) {
        Resources r = c.getResources();
        return r.getIdentifier(nombre, tipo, c.getPackageName());
    }
}
