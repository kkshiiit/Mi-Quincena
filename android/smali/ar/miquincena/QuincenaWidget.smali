.class public Lar/miquincena/QuincenaWidget;
.super Landroid/appwidget/AppWidgetProvider;
.source "QuincenaWidget.java"


# static fields
.field static final ANCHO:I = 0x2

.field static final CHICO:I = 0x1

.field static final DATOS:Ljava/lang/String; = "widget-data"

.field static final GRANDE:I = 0x3

.field static final INMUTABLE:I = 0x4000000

.field static final MEDIDA:[[I

.field static final MINI:I = 0x0

.field static final NOMBRE:[Ljava/lang/String;

.field static final TIC:Ljava/lang/String; = "ar.miquincena.WIDGET"


# direct methods
.method static constructor <clinit>()V
    .locals 7

    .prologue
    const/4 v6, 0x4

    const/4 v5, 0x3

    const/4 v4, 0x1

    const/4 v3, 0x0

    const/4 v2, 0x2

    .line 42
    new-array v0, v6, [Ljava/lang/String;

    const-string v1, "mini"

    aput-object v1, v0, v3

    const-string v1, "chico"

    aput-object v1, v0, v4

    const-string v1, "ancho"

    aput-object v1, v0, v2

    const-string v1, "grande"

    aput-object v1, v0, v5

    sput-object v0, Lar/miquincena/QuincenaWidget;->NOMBRE:[Ljava/lang/String;

    .line 43
    new-array v0, v6, [[I

    new-array v1, v2, [I

    fill-array-data v1, :array_0

    aput-object v1, v0, v3

    new-array v1, v2, [I

    fill-array-data v1, :array_1

    aput-object v1, v0, v4

    new-array v1, v2, [I

    fill-array-data v1, :array_2

    aput-object v1, v0, v2

    new-array v1, v2, [I

    fill-array-data v1, :array_3

    aput-object v1, v0, v5

    sput-object v0, Lar/miquincena/QuincenaWidget;->MEDIDA:[[I

    return-void

    :array_0
    .array-data 4
        0x154
        0x4c
    .end array-data

    :array_1
    .array-data 4
        0xa4
        0xa4
    .end array-data

    :array_2
    .array-data 4
        0x154
        0xa4
    .end array-data

    :array_3
    .array-data 4
        0x154
        0x158
    .end array-data
.end method

.method public constructor <init>()V
    .locals 0

    .prologue
    .line 38
    invoke-direct {p0}, Landroid/appwidget/AppWidgetProvider;-><init>()V

    return-void
.end method

.method static abrir(Landroid/content/Context;Ljava/lang/String;)Landroid/app/PendingIntent;
    .locals 3

    .prologue
    .line 312
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lar/miquincena/MainActivity;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v1, "android.intent.action.MAIN"

    invoke-virtual {v0, v1}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object v0

    const-string v1, "android.intent.category.LAUNCHER"

    invoke-virtual {v0, v1}, Landroid/content/Intent;->addCategory(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object v1

    .line 313
    const/high16 v0, 0x30000000

    invoke-virtual {v1, v0}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 314
    if-eqz p1, :cond_0

    const-string v0, "accion"

    invoke-virtual {v1, v0, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 315
    :cond_0
    if-nez p1, :cond_1

    const/4 v0, 0x1

    :goto_0
    const/high16 v2, 0xc000000

    invoke-static {p0, v0, v1, v2}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v0

    return-object v0

    :cond_1
    const/4 v0, 0x2

    goto :goto_0
.end method

.method static accion(Landroid/app/Activity;)Ljava/lang/String;
    .locals 3

    .prologue
    .line 113
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    move-result-object v1

    .line 114
    if-nez v1, :cond_0

    const/4 v0, 0x0

    .line 115
    :goto_0
    if-nez v0, :cond_1

    const-string v0, ""

    .line 117
    :goto_1
    return-object v0

    .line 114
    :cond_0
    const-string v0, "accion"

    invoke-virtual {v1, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    goto :goto_0

    .line 116
    :cond_1
    const-string v2, "accion"

    invoke-virtual {v1, v2}, Landroid/content/Intent;->removeExtra(Ljava/lang/String;)V

    goto :goto_1
.end method

.method static agregar(Landroid/content/Context;Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .prologue
    .line 90
    const/4 v0, 0x2

    .line 91
    const/4 v1, 0x0

    :goto_0
    :try_start_0
    sget-object v2, Lar/miquincena/QuincenaWidget;->NOMBRE:[Ljava/lang/String;

    array-length v2, v2

    if-ge v1, v2, :cond_1

    sget-object v2, Lar/miquincena/QuincenaWidget;->NOMBRE:[Ljava/lang/String;

    aget-object v2, v2, v1

    invoke-virtual {v2, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v2

    if-eqz v2, :cond_0

    move v0, v1

    :cond_0
    add-int/lit8 v1, v1, 0x1

    goto :goto_0

    .line 92
    :cond_1
    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;

    move-result-object v1

    .line 93
    invoke-virtual {v1}, Landroid/appwidget/AppWidgetManager;->isRequestPinAppWidgetSupported()Z

    move-result v2

    if-eqz v2, :cond_2

    new-instance v2, Landroid/content/ComponentName;

    invoke-static {v0}, Lar/miquincena/QuincenaWidget;->clase(I)Ljava/lang/Class;

    move-result-object v0

    invoke-direct {v2, p0, v0}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const/4 v0, 0x0

    const/4 v3, 0x0

    invoke-virtual {v1, v2, v0, v3}, Landroid/appwidget/AppWidgetManager;->requestPinAppWidget(Landroid/content/ComponentName;Landroid/os/Bundle;Landroid/app/PendingIntent;)Z

    move-result v0

    if-eqz v0, :cond_2

    const-string v0, "ok"
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 96
    :goto_1
    return-object v0

    .line 94
    :catch_0
    move-exception v0

    .line 96
    :cond_2
    const-string v0, "no"

    goto :goto_1
.end method

.method static clase(I)Ljava/lang/Class;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I)",
            "Ljava/lang/Class",
            "<*>;"
        }
    .end annotation

    .prologue
    .line 51
    if-nez p0, :cond_0

    const-class v0, Lar/miquincena/WidgetMini;

    :goto_0
    return-object v0

    :cond_0
    const/4 v0, 0x1

    if-ne p0, v0, :cond_1

    const-class v0, Lar/miquincena/WidgetChico;

    goto :goto_0

    :cond_1
    const/4 v0, 0x3

    if-ne p0, v0, :cond_2

    const-class v0, Lar/miquincena/WidgetGrande;

    goto :goto_0

    :cond_2
    const-class v0, Lar/miquincena/WidgetAncho;

    goto :goto_0
.end method

.method static color(Lorg/json/JSONObject;Ljava/lang/String;I)I
    .locals 1

    .prologue
    .line 343
    :try_start_0
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    move-result p2

    .line 345
    :goto_0
    return p2

    .line 344
    :catch_0
    move-exception v0

    goto :goto_0
.end method

.method static colores(Landroid/content/Context;)Lorg/json/JSONObject;
    .locals 12

    .prologue
    const/4 v0, 0x0

    const/4 v2, 0x0

    .line 319
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v3, 0x1f

    if-ge v1, v3, :cond_1

    .line 330
    :cond_0
    :goto_0
    return-object v0

    .line 321
    :cond_1
    :try_start_0
    new-instance v1, Lorg/json/JSONObject;

    invoke-direct {v1}, Lorg/json/JSONObject;-><init>()V

    .line 322
    const/4 v3, 0x6

    new-array v3, v3, [[Ljava/lang/String;

    const/4 v4, 0x0

    const/4 v5, 0x2

    new-array v5, v5, [Ljava/lang/String;

    const/4 v6, 0x0

    const-string v7, "bg"

    aput-object v7, v5, v6

    const/4 v6, 0x1

    const-string v7, "accent1_100"

    aput-object v7, v5, v6

    aput-object v5, v3, v4

    const/4 v4, 0x1

    const/4 v5, 0x2

    new-array v5, v5, [Ljava/lang/String;

    const/4 v6, 0x0

    const-string v7, "ink"

    aput-object v7, v5, v6

    const/4 v6, 0x1

    const-string v7, "accent1_900"

    aput-object v7, v5, v6

    aput-object v5, v3, v4

    const/4 v4, 0x2

    const/4 v5, 0x2

    new-array v5, v5, [Ljava/lang/String;

    const/4 v6, 0x0

    const-string v7, "mu"

    aput-object v7, v5, v6

    const/4 v6, 0x1

    const-string v7, "neutral2_700"

    aput-object v7, v5, v6

    aput-object v5, v3, v4

    const/4 v4, 0x3

    const/4 v5, 0x2

    new-array v5, v5, [Ljava/lang/String;

    const/4 v6, 0x0

    const-string v7, "ac"

    aput-object v7, v5, v6

    const/4 v6, 0x1

    const-string v7, "accent1_600"

    aput-object v7, v5, v6

    aput-object v5, v3, v4

    const/4 v4, 0x4

    const/4 v5, 0x2

    new-array v5, v5, [Ljava/lang/String;

    const/4 v6, 0x0

    const-string v7, "on"

    aput-object v7, v5, v6

    const/4 v6, 0x1

    const-string v7, "accent1_0"

    aput-object v7, v5, v6

    aput-object v5, v3, v4

    const/4 v4, 0x5

    const/4 v5, 0x2

    new-array v5, v5, [Ljava/lang/String;

    const/4 v6, 0x0

    const-string v7, "off"

    aput-object v7, v5, v6

    const/4 v6, 0x1

    const-string v7, "accent1_200"

    aput-object v7, v5, v6

    aput-object v5, v3, v4

    .line 323
    array-length v4, v3

    :goto_1
    if-ge v2, v4, :cond_2

    aget-object v5, v3, v2

    .line 324
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    move-result-object v6

    new-instance v7, Ljava/lang/StringBuilder;

    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    const-string v8, "system_"

    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v7

    const/4 v8, 0x1

    aget-object v8, v5, v8

    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v7

    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v7

    const-string v8, "color"

    const-string v9, "android"

    invoke-virtual {v6, v7, v8, v9}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    move-result v6

    .line 325
    if-eqz v6, :cond_0

    .line 326
    const/4 v7, 0x0

    aget-object v5, v5, v7

    sget-object v7, Ljava/util/Locale;->US:Ljava/util/Locale;

    const-string v8, "#%06x"

    const/4 v9, 0x1

    new-array v9, v9, [Ljava/lang/Object;

    const/4 v10, 0x0

    invoke-virtual {p0, v6}, Landroid/content/Context;->getColor(I)I

    move-result v6

    const v11, 0xffffff

    and-int/2addr v6, v11

    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v6

    aput-object v6, v9, v10

    invoke-static {v7, v8, v9}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v6

    invoke-virtual {v1, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 323
    add-int/lit8 v2, v2, 0x1

    goto :goto_1

    :cond_2
    move-object v0, v1

    .line 328
    goto/16 :goto_0

    .line 329
    :catch_0
    move-exception v1

    goto/16 :goto_0
.end method

.method static cuadro(Lorg/json/JSONObject;)Lorg/json/JSONObject;
    .locals 6

    .prologue
    const/4 v0, 0x0

    .line 168
    const-string v1, "cuadros"

    invoke-virtual {p0, v1}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    move-result-object v3

    .line 169
    if-eqz v3, :cond_0

    invoke-virtual {v3}, Lorg/json/JSONArray;->length()I

    move-result v1

    if-nez v1, :cond_2

    :cond_0
    const/4 v1, 0x0

    .line 176
    :cond_1
    return-object v1

    .line 170
    :cond_2
    new-instance v1, Ljava/text/SimpleDateFormat;

    const-string v2, "yyyy-MM-dd"

    sget-object v4, Ljava/util/Locale;->US:Ljava/util/Locale;

    invoke-direct {v1, v2, v4}, Ljava/text/SimpleDateFormat;-><init>(Ljava/lang/String;Ljava/util/Locale;)V

    new-instance v2, Ljava/util/Date;

    invoke-direct {v2}, Ljava/util/Date;-><init>()V

    invoke-virtual {v1, v2}, Ljava/text/SimpleDateFormat;->format(Ljava/util/Date;)Ljava/lang/String;

    move-result-object v4

    .line 171
    invoke-virtual {v3, v0}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    move-result-object v1

    .line 172
    :goto_0
    invoke-virtual {v3}, Lorg/json/JSONArray;->length()I

    move-result v2

    if-ge v0, v2, :cond_1

    .line 173
    invoke-virtual {v3, v0}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    move-result-object v2

    .line 174
    if-eqz v2, :cond_3

    const-string v5, "d"

    invoke-virtual {v2, v5}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    invoke-virtual {v5, v4}, Ljava/lang/String;->compareTo(Ljava/lang/String;)I

    move-result v5

    if-gtz v5, :cond_3

    move-object v1, v2

    .line 172
    :cond_3
    add-int/lit8 v0, v0, 0x1

    goto :goto_0
.end method

.method static datos(Landroid/content/Context;)Lorg/json/JSONObject;
    .locals 4

    .prologue
    .line 134
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    invoke-static {p0}, Lar/miquincena/QuincenaWidget;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    move-result-object v1

    const-string v2, "widget-data"

    const-string v3, "{}"

    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-direct {v0, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 136
    :goto_0
    return-object v0

    .line 135
    :catch_0
    move-exception v0

    .line 136
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    goto :goto_0
.end method

.method static forma(III)I
    .locals 1

    .prologue
    .line 180
    if-lez p1, :cond_0

    if-gtz p2, :cond_1

    :cond_0
    move v0, p0

    .line 183
    :goto_0
    return v0

    .line 181
    :cond_1
    const/16 v0, 0x78

    if-ge p2, v0, :cond_2

    const/4 v0, 0x0

    goto :goto_0

    .line 182
    :cond_2
    const/16 v0, 0xe6

    if-ge p1, v0, :cond_3

    const/4 v0, 0x1

    goto :goto_0

    .line 183
    :cond_3
    const/16 v0, 0x10e

    if-ge p2, v0, :cond_4

    const/4 v0, 0x2

    goto :goto_0

    :cond_4
    const/4 v0, 0x3

    goto :goto_0
.end method

.method static grilla(Landroid/content/Context;ZILorg/json/JSONObject;Lorg/json/JSONObject;IIII)Landroid/graphics/Bitmap;
    .locals 29

    .prologue
    .line 264
    const-string v5, "dias"

    move-object/from16 v0, p3

    invoke-virtual {v0, v5}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v11

    .line 265
    invoke-virtual/range {p0 .. p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    move-result-object v5

    invoke-virtual {v5}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    move-result-object v5

    iget v12, v5, Landroid/util/DisplayMetrics;->density:F

    .line 266
    const/4 v5, 0x1

    invoke-virtual {v11}, Ljava/lang/String;->length()I

    move-result v6

    invoke-static {v5, v6}, Ljava/lang/Math;->max(II)I

    move-result v6

    if-eqz p1, :cond_2

    const/16 v5, 0x8

    move v10, v5

    :goto_0
    if-eqz p1, :cond_3

    add-int/lit8 v5, v6, 0x7

    div-int/lit8 v5, v5, 0x8

    move v6, v5

    .line 267
    :goto_1
    if-eqz p1, :cond_4

    const/4 v5, 0x6

    :goto_2
    int-to-float v5, v5

    mul-float v13, v5, v12

    if-eqz p1, :cond_5

    const/16 v5, 0x22

    :goto_3
    int-to-float v5, v5

    mul-float v14, v5, v12

    const/high16 v5, 0x40000000    # 2.0f

    mul-float v15, v5, v12

    .line 268
    const/4 v5, 0x1

    move/from16 v0, p2

    int-to-float v7, v0

    mul-float/2addr v7, v12

    invoke-static {v7}, Ljava/lang/Math;->round(F)I

    move-result v7

    invoke-static {v5, v7}, Ljava/lang/Math;->max(II)I

    move-result v7

    int-to-float v5, v6

    mul-float/2addr v5, v14

    add-int/lit8 v6, v6, -0x1

    int-to-float v6, v6

    mul-float/2addr v6, v13

    add-float/2addr v5, v6

    const/high16 v6, 0x40000000    # 2.0f

    mul-float/2addr v6, v15

    add-float/2addr v5, v6

    invoke-static {v5}, Ljava/lang/Math;->round(F)I

    move-result v6

    .line 269
    int-to-float v5, v7

    const/high16 v8, 0x40000000    # 2.0f

    mul-float/2addr v8, v15

    sub-float/2addr v5, v8

    add-int/lit8 v8, v10, -0x1

    int-to-float v8, v8

    mul-float/2addr v8, v13

    sub-float/2addr v5, v8

    int-to-float v8, v10

    div-float v16, v5, v8

    if-eqz p1, :cond_6

    const/16 v5, 0xa

    :goto_4
    int-to-float v5, v5

    mul-float v17, v5, v12

    .line 270
    const-string v5, "warn"

    const/16 v8, -0x2c95

    move-object/from16 v0, p4

    invoke-static {v0, v5, v8}, Lar/miquincena/QuincenaWidget;->color(Lorg/json/JSONObject;Ljava/lang/String;I)I

    move-result v9

    const-string v5, "off"

    const v8, -0xc5cbd1

    move-object/from16 v0, p4

    invoke-static {v0, v5, v8}, Lar/miquincena/QuincenaWidget;->color(Lorg/json/JSONObject;Ljava/lang/String;I)I

    move-result v8

    const-string v5, "n0"

    const/16 v18, 0x1

    move-object/from16 v0, p3

    move/from16 v1, v18

    invoke-virtual {v0, v5, v1}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    move-result v18

    .line 271
    sget-object v5, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    invoke-static {v7, v6, v5}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    move-result-object v19

    .line 272
    new-instance v20, Landroid/graphics/Canvas;

    move-object/from16 v0, v20

    move-object/from16 v1, v19

    invoke-direct {v0, v1}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 273
    new-instance v21, Landroid/graphics/Paint;

    const/4 v5, 0x1

    move-object/from16 v0, v21

    invoke-direct {v0, v5}, Landroid/graphics/Paint;-><init>(I)V

    .line 274
    sget-object v5, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;

    move-object/from16 v0, v21

    invoke-virtual {v0, v5}, Landroid/graphics/Paint;->setTextAlign(Landroid/graphics/Paint$Align;)V

    .line 275
    const-string v5, "sans-serif"

    const/4 v6, 0x1

    invoke-static {v5, v6}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    move-result-object v5

    move-object/from16 v0, v21

    invoke-virtual {v0, v5}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 276
    const/high16 v5, 0x41500000    # 13.0f

    mul-float/2addr v5, v12

    move-object/from16 v0, v21

    invoke-virtual {v0, v5}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 277
    const/4 v5, 0x0

    :goto_5
    invoke-virtual {v11}, Ljava/lang/String;->length()I

    move-result v6

    if-ge v5, v6, :cond_c

    .line 278
    invoke-virtual {v11, v5}, Ljava/lang/String;->charAt(I)C

    move-result v6

    invoke-static {v6}, Ljava/lang/Character;->toLowerCase(C)C

    move-result v22

    .line 279
    invoke-virtual {v11, v5}, Ljava/lang/String;->charAt(I)C

    move-result v6

    move/from16 v0, v22

    if-eq v0, v6, :cond_7

    const/4 v6, 0x1

    .line 280
    :goto_6
    rem-int v7, v5, v10

    int-to-float v7, v7

    add-float v23, v16, v13

    mul-float v7, v7, v23

    add-float v23, v15, v7

    div-int v7, v5, v10

    int-to-float v7, v7

    add-float v24, v14, v13

    mul-float v7, v7, v24

    add-float v24, v15, v7

    .line 281
    new-instance v25, Landroid/graphics/RectF;

    add-float v7, v23, v16

    add-float v26, v24, v14

    move-object/from16 v0, v25

    move/from16 v1, v23

    move/from16 v2, v24

    move/from16 v3, v26

    invoke-direct {v0, v1, v2, v7, v3}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 282
    const/16 v7, 0x66

    move/from16 v0, v22

    if-ne v0, v7, :cond_8

    .line 283
    move-object/from16 v0, v25

    invoke-virtual {v0, v12, v12}, Landroid/graphics/RectF;->inset(FF)V

    .line 284
    sget-object v7, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 285
    const/high16 v7, 0x40000000    # 2.0f

    mul-float/2addr v7, v12

    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 286
    new-instance v7, Landroid/graphics/DashPathEffect;

    const/16 v26, 0x2

    move/from16 v0, v26

    new-array v0, v0, [F

    move-object/from16 v26, v0

    const/16 v27, 0x0

    const/high16 v28, 0x40800000    # 4.0f

    mul-float v28, v28, v12

    aput v28, v26, v27

    const/16 v27, 0x1

    const/high16 v28, 0x40400000    # 3.0f

    mul-float v28, v28, v12

    aput v28, v26, v27

    const/16 v27, 0x0

    move-object/from16 v0, v26

    move/from16 v1, v27

    invoke-direct {v7, v0, v1}, Landroid/graphics/DashPathEffect;-><init>([FF)V

    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setPathEffect(Landroid/graphics/PathEffect;)Landroid/graphics/PathEffect;

    .line 287
    move-object/from16 v0, v21

    invoke-virtual {v0, v9}, Landroid/graphics/Paint;->setColor(I)V

    .line 288
    move-object/from16 v0, v20

    move-object/from16 v1, v25

    move/from16 v2, v17

    move/from16 v3, v17

    move-object/from16 v4, v21

    invoke-virtual {v0, v1, v2, v3, v4}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 289
    const/4 v7, 0x0

    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setPathEffect(Landroid/graphics/PathEffect;)Landroid/graphics/PathEffect;

    .line 295
    :goto_7
    if-eqz v6, :cond_0

    .line 296
    new-instance v6, Landroid/graphics/RectF;

    sub-float v7, v23, v12

    sub-float v25, v24, v12

    add-float v26, v23, v16

    add-float v26, v26, v12

    add-float v27, v24, v14

    add-float v27, v27, v12

    move/from16 v0, v25

    move/from16 v1, v26

    move/from16 v2, v27

    invoke-direct {v6, v7, v0, v1, v2}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 297
    sget-object v7, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 298
    const/high16 v7, 0x40000000    # 2.0f

    mul-float/2addr v7, v12

    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 299
    move-object/from16 v0, v21

    move/from16 v1, p5

    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 300
    add-float v7, v17, v12

    add-float v25, v17, v12

    move-object/from16 v0, v20

    move/from16 v1, v25

    move-object/from16 v2, v21

    invoke-virtual {v0, v6, v7, v1, v2}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 302
    :cond_0
    if-eqz p1, :cond_1

    .line 303
    sget-object v6, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    move-object/from16 v0, v21

    invoke-virtual {v0, v6}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 304
    const/16 v6, 0x74

    move/from16 v0, v22

    if-ne v0, v6, :cond_a

    move/from16 v6, p8

    :goto_8
    move-object/from16 v0, v21

    invoke-virtual {v0, v6}, Landroid/graphics/Paint;->setColor(I)V

    .line 305
    add-int v6, v18, v5

    invoke-static {v6}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    move-result-object v6

    const/high16 v7, 0x40000000    # 2.0f

    div-float v7, v16, v7

    add-float v7, v7, v23

    const/high16 v22, 0x40000000    # 2.0f

    div-float v22, v14, v22

    add-float v22, v22, v24

    invoke-virtual/range {v21 .. v21}, Landroid/graphics/Paint;->ascent()F

    move-result v23

    invoke-virtual/range {v21 .. v21}, Landroid/graphics/Paint;->descent()F

    move-result v24

    add-float v23, v23, v24

    const/high16 v24, 0x40000000    # 2.0f

    div-float v23, v23, v24

    sub-float v22, v22, v23

    move-object/from16 v0, v20

    move/from16 v1, v22

    move-object/from16 v2, v21

    invoke-virtual {v0, v6, v7, v1, v2}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 277
    :cond_1
    add-int/lit8 v5, v5, 0x1

    goto/16 :goto_5

    :cond_2
    move v10, v6

    .line 266
    goto/16 :goto_0

    :cond_3
    const/4 v5, 0x1

    move v6, v5

    goto/16 :goto_1

    .line 267
    :cond_4
    const/4 v5, 0x4

    goto/16 :goto_2

    :cond_5
    const/16 v5, 0x10

    goto/16 :goto_3

    .line 269
    :cond_6
    const/4 v5, 0x5

    goto/16 :goto_4

    .line 279
    :cond_7
    const/4 v6, 0x0

    goto/16 :goto_6

    .line 291
    :cond_8
    sget-object v7, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 292
    const/16 v7, 0x74

    move/from16 v0, v22

    if-ne v0, v7, :cond_9

    move/from16 v7, p7

    :goto_9
    move-object/from16 v0, v21

    invoke-virtual {v0, v7}, Landroid/graphics/Paint;->setColor(I)V

    .line 293
    move-object/from16 v0, v20

    move-object/from16 v1, v25

    move/from16 v2, v17

    move/from16 v3, v17

    move-object/from16 v4, v21

    invoke-virtual {v0, v1, v2, v3, v4}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    goto/16 :goto_7

    :cond_9
    move v7, v8

    .line 292
    goto :goto_9

    .line 304
    :cond_a
    const/16 v6, 0x66

    move/from16 v0, v22

    if-ne v0, v6, :cond_b

    move v6, v9

    goto :goto_8

    :cond_b
    move/from16 v6, p6

    goto :goto_8

    .line 308
    :cond_c
    return-object v19
.end method

.method static guardar(Landroid/content/Context;Ljava/lang/String;)V
    .locals 2

    .prologue
    .line 80
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 81
    invoke-static {p0}, Lar/miquincena/QuincenaWidget;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    const-string v1, "widget-data"

    invoke-interface {v0, v1, p1}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    move-result-object v0

    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->commit()Z

    .line 82
    invoke-static {p0}, Lar/miquincena/QuincenaWidget;->todos(Landroid/content/Context;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 85
    :goto_0
    return-void

    .line 83
    :catch_0
    move-exception v0

    goto :goto_0
.end method

.method static info(Landroid/content/Context;)Ljava/lang/String;
    .locals 3

    .prologue
    .line 102
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 103
    invoke-static {p0}, Lar/miquincena/QuincenaWidget;->colores(Landroid/content/Context;)Lorg/json/JSONObject;

    move-result-object v1

    .line 104
    if-eqz v1, :cond_0

    const-string v2, "colores"

    invoke-virtual {v0, v2, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 105
    :cond_0
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    move-result-object v0

    .line 107
    :goto_0
    return-object v0

    .line 106
    :catch_0
    move-exception v0

    .line 107
    const-string v0, "{}"

    goto :goto_0
.end method

.method static otraVez(Lar/miquincena/MainActivity;Landroid/content/Intent;)V
    .locals 1

    .prologue
    .line 122
    invoke-virtual {p0, p1}, Lar/miquincena/MainActivity;->setIntent(Landroid/content/Intent;)V

    .line 123
    if-eqz p1, :cond_0

    const-string v0, "accion"

    invoke-virtual {p1, v0}, Landroid/content/Intent;->hasExtra(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    const-string v0, "window.atajo&&atajo()"

    invoke-virtual {p0, v0}, Lar/miquincena/MainActivity;->js(Ljava/lang/String;)V

    .line 124
    :cond_0
    return-void
.end method

.method static pintar(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;IILorg/json/JSONObject;)V
    .locals 3

    .prologue
    const/4 v1, 0x0

    .line 188
    :try_start_0
    invoke-virtual {p1, p2}, Landroid/appwidget/AppWidgetManager;->getAppWidgetOptions(I)Landroid/os/Bundle;

    move-result-object v2

    .line 189
    if-nez v2, :cond_0

    move v0, v1

    .line 190
    :goto_0
    if-nez v2, :cond_1

    .line 191
    :goto_1
    invoke-static {p3, v0, v1}, Lar/miquincena/QuincenaWidget;->forma(III)I

    move-result v1

    if-lez v0, :cond_2

    :goto_2
    invoke-static {p0, v1, v0, p4}, Lar/miquincena/QuincenaWidget;->vista(Landroid/content/Context;IILorg/json/JSONObject;)Landroid/widget/RemoteViews;

    move-result-object v0

    invoke-virtual {p1, p2, v0}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V

    .line 194
    :goto_3
    return-void

    .line 189
    :cond_0
    const-string v0, "appWidgetMinWidth"

    invoke-virtual {v2, v0}, Landroid/os/Bundle;->getInt(Ljava/lang/String;)I

    move-result v0

    goto :goto_0

    .line 190
    :cond_1
    const-string v1, "appWidgetMaxHeight"

    invoke-virtual {v2, v1}, Landroid/os/Bundle;->getInt(Ljava/lang/String;)I

    move-result v1

    goto :goto_1

    .line 191
    :cond_2
    sget-object v0, Lar/miquincena/QuincenaWidget;->MEDIDA:[[I

    aget-object v0, v0, p3

    const/4 v2, 0x0

    aget v0, v0, v2
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_2

    .line 192
    :catch_0
    move-exception v0

    goto :goto_3
.end method

.method static poner(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)V
    .locals 1

    .prologue
    .line 336
    :try_start_0
    invoke-virtual {p0, p1, p2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 339
    :goto_0
    return-void

    .line 337
    :catch_0
    move-exception v0

    goto :goto_0
.end method

.method static prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;
    .locals 2

    .prologue
    .line 129
    const-string v0, "miquincena"

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    move-result-object v0

    return-object v0
.end method

.method static programar(Landroid/content/Context;)V
    .locals 6

    .prologue
    .line 155
    :try_start_0
    invoke-static {}, Ljava/util/Calendar;->getInstance()Ljava/util/Calendar;

    move-result-object v1

    .line 156
    const/4 v0, 0x5

    const/4 v2, 0x1

    invoke-virtual {v1, v0, v2}, Ljava/util/Calendar;->add(II)V

    .line 157
    const/16 v0, 0xb

    const/4 v2, 0x0

    invoke-virtual {v1, v0, v2}, Ljava/util/Calendar;->set(II)V

    .line 158
    const/16 v0, 0xc

    const/4 v2, 0x0

    invoke-virtual {v1, v0, v2}, Ljava/util/Calendar;->set(II)V

    .line 159
    const/16 v0, 0xd

    const/16 v2, 0x14

    invoke-virtual {v1, v0, v2}, Ljava/util/Calendar;->set(II)V

    .line 160
    const/16 v0, 0x9

    new-instance v2, Landroid/content/Intent;

    const-class v3, Lar/miquincena/WidgetAncho;

    invoke-direct {v2, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v3, "ar.miquincena.WIDGET"

    invoke-virtual {v2, v3}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object v2

    const/high16 v3, 0xc000000

    invoke-static {p0, v0, v2, v3}, Landroid/app/PendingIntent;->getBroadcast(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v2

    .line 161
    const-string v0, "alarm"

    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/AlarmManager;

    const/4 v3, 0x1

    invoke-virtual {v1}, Ljava/util/Calendar;->getTimeInMillis()J

    move-result-wide v4

    invoke-virtual {v0, v3, v4, v5, v2}, Landroid/app/AlarmManager;->set(IJLandroid/app/PendingIntent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 164
    :goto_0
    return-void

    .line 162
    :catch_0
    move-exception v0

    goto :goto_0
.end method

.method static res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I
    .locals 2

    .prologue
    .line 350
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    move-result-object v0

    .line 351
    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v0, p1, p2, v1}, Landroid/content/res/Resources;->getIdentifier(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)I

    move-result v0

    return v0
.end method

.method static texto(Landroid/content/Context;Landroid/widget/RemoteViews;Ljava/lang/String;Ljava/lang/String;IZ)V
    .locals 2

    .prologue
    .line 256
    const-string v0, "id"

    invoke-static {p0, p2, v0}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v1

    .line 257
    if-eqz p5, :cond_0

    invoke-virtual {p3}, Ljava/lang/String;->length()I

    move-result v0

    if-lez v0, :cond_0

    const/4 v0, 0x0

    :goto_0
    invoke-virtual {p1, v1, v0}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 258
    invoke-virtual {p1, v1, p3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V

    .line 259
    invoke-virtual {p1, v1, p4}, Landroid/widget/RemoteViews;->setTextColor(II)V

    .line 260
    return-void

    .line 257
    :cond_0
    const/16 v0, 0x8

    goto :goto_0
.end method

.method static todos(Landroid/content/Context;)V
    .locals 8

    .prologue
    const/4 v1, 0x0

    .line 141
    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;

    move-result-object v4

    .line 142
    invoke-static {p0}, Lar/miquincena/QuincenaWidget;->datos(Landroid/content/Context;)Lorg/json/JSONObject;

    move-result-object v5

    move v3, v1

    move v2, v1

    .line 144
    :goto_0
    const/4 v0, 0x4

    if-ge v3, v0, :cond_1

    .line 145
    new-instance v0, Landroid/content/ComponentName;

    invoke-static {v3}, Lar/miquincena/QuincenaWidget;->clase(I)Ljava/lang/Class;

    move-result-object v6

    invoke-direct {v0, p0, v6}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    invoke-virtual {v4, v0}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I

    move-result-object v6

    array-length v7, v6

    move v0, v1

    :goto_1
    if-ge v0, v7, :cond_0

    aget v2, v6, v0

    .line 146
    invoke-static {p0, v4, v2, v3, v5}, Lar/miquincena/QuincenaWidget;->pintar(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;IILorg/json/JSONObject;)V

    .line 147
    const/4 v2, 0x1

    .line 145
    add-int/lit8 v0, v0, 0x1

    goto :goto_1

    .line 144
    :cond_0
    add-int/lit8 v0, v3, 0x1

    move v3, v0

    goto :goto_0

    .line 149
    :cond_1
    if-eqz v2, :cond_2

    invoke-static {p0}, Lar/miquincena/QuincenaWidget;->programar(Landroid/content/Context;)V

    .line 150
    :cond_2
    return-void
.end method

.method static vista(Landroid/content/Context;IILorg/json/JSONObject;)Landroid/widget/RemoteViews;
    .locals 21

    .prologue
    .line 197
    invoke-static/range {p3 .. p3}, Lar/miquincena/QuincenaWidget;->cuadro(Lorg/json/JSONObject;)Lorg/json/JSONObject;

    move-result-object v14

    const-string v1, "colores"

    move-object/from16 v0, p3

    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    move-result-object v15

    .line 198
    const-string v1, "fondo"

    const-string v2, "look"

    move-object/from16 v0, p3

    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 199
    invoke-static/range {p0 .. p0}, Lar/miquincena/QuincenaWidget;->colores(Landroid/content/Context;)Lorg/json/JSONObject;

    move-result-object v1

    .line 200
    if-eqz v1, :cond_0

    if-eqz v15, :cond_0

    .line 201
    const-string v2, "bg"

    const-string v3, "bg"

    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->poner(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)V

    .line 202
    const-string v2, "ink"

    const-string v3, "ink"

    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->poner(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)V

    .line 203
    const-string v2, "mu"

    const-string v3, "mu"

    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->poner(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)V

    .line 204
    const-string v2, "ac"

    const-string v3, "ac"

    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->poner(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)V

    .line 205
    const-string v2, "on"

    const-string v3, "on"

    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->poner(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)V

    .line 206
    const-string v2, "off"

    const-string v3, "off"

    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-static {v15, v2, v1}, Lar/miquincena/QuincenaWidget;->poner(Lorg/json/JSONObject;Ljava/lang/String;Ljava/lang/String;)V

    .line 209
    :cond_0
    const-string v1, "bg"

    const v2, -0xe4e7ea

    invoke-static {v15, v1, v2}, Lar/miquincena/QuincenaWidget;->color(Lorg/json/JSONObject;Ljava/lang/String;I)I

    move-result v1

    const-string v2, "ink"

    const v3, -0xc1320

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->color(Lorg/json/JSONObject;Ljava/lang/String;I)I

    move-result v10

    const-string v2, "mu"

    const v3, -0x36404e

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->color(Lorg/json/JSONObject;Ljava/lang/String;I)I

    move-result v5

    .line 210
    const-string v2, "ac"

    const v3, -0x9e93

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->color(Lorg/json/JSONObject;Ljava/lang/String;I)I

    move-result v18

    const-string v2, "on"

    const v3, -0xe4e4e5

    invoke-static {v15, v2, v3}, Lar/miquincena/QuincenaWidget;->color(Lorg/json/JSONObject;Ljava/lang/String;I)I

    move-result v19

    .line 211
    new-instance v2, Landroid/widget/RemoteViews;

    invoke-virtual/range {p0 .. p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    move-result-object v3

    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    const-string v6, "widget_"

    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v4

    sget-object v6, Lar/miquincena/QuincenaWidget;->NOMBRE:[Ljava/lang/String;

    aget-object v6, v6, p1

    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v4

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    const-string v6, "layout"

    move-object/from16 v0, p0

    invoke-static {v0, v4, v6}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v4

    invoke-direct {v2, v3, v4}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V

    .line 212
    const-string v3, "w_fondo"

    const-string v4, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v3, v4}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v3

    const-string v4, "setColorFilter"

    invoke-virtual {v2, v3, v4, v1}, Landroid/widget/RemoteViews;->setInt(ILjava/lang/String;I)V

    .line 213
    const-string v1, "w_fondo"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v1

    const-string v3, "setImageAlpha"

    const-string v4, "alpha"

    const/16 v6, 0x64

    move-object/from16 v0, p3

    invoke-virtual {v0, v4, v6}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    move-result v4

    int-to-float v4, v4

    const v6, 0x40233333    # 2.55f

    mul-float/2addr v4, v6

    invoke-static {v4}, Ljava/lang/Math;->round(F)I

    move-result v4

    invoke-virtual {v2, v1, v3, v4}, Landroid/widget/RemoteViews;->setInt(ILjava/lang/String;I)V

    .line 214
    const-string v1, "w_todo"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v1

    const/4 v3, 0x0

    move-object/from16 v0, p0

    invoke-static {v0, v3}, Lar/miquincena/QuincenaWidget;->abrir(Landroid/content/Context;Ljava/lang/String;)Landroid/app/PendingIntent;

    move-result-object v3

    invoke-virtual {v2, v1, v3}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V

    .line 216
    if-nez v14, :cond_7

    const/4 v1, 0x1

    move/from16 v20, v1

    :goto_0
    if-nez v20, :cond_8

    const-string v1, "hours"

    const/4 v3, 0x1

    move-object/from16 v0, p3

    invoke-virtual {v0, v1, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v1

    if-eqz v1, :cond_8

    const/4 v1, 0x1

    move/from16 v17, v1

    :goto_1
    if-nez v20, :cond_9

    const-string v1, "days"

    const/4 v3, 0x1

    move-object/from16 v0, p3

    invoke-virtual {v0, v1, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v1

    if-eqz v1, :cond_9

    const/4 v1, 0x1

    move/from16 v16, v1

    .line 217
    :goto_2
    if-nez v20, :cond_a

    const-string v1, "pay"

    const/4 v3, 0x1

    move-object/from16 v0, p3

    invoke-virtual {v0, v1, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v1

    if-eqz v1, :cond_a

    const/4 v1, 0x1

    move v12, v1

    :goto_3
    const-string v1, "plus"

    const/4 v3, 0x1

    move-object/from16 v0, p3

    invoke-virtual {v0, v1, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    move-result v1

    if-eqz v1, :cond_b

    if-nez p1, :cond_1

    const/16 v1, 0xaa

    move/from16 v0, p2

    if-lt v0, v1, :cond_b

    :cond_1
    const/4 v1, 0x1

    move v13, v1

    .line 218
    :goto_4
    if-eqz v20, :cond_c

    const-string v4, "Mi Quincena"

    .line 219
    :goto_5
    if-eqz v20, :cond_e

    const-string v9, "Abrir la app"

    .line 220
    :goto_6
    const-string v3, "w_titulo"

    const/4 v6, 0x1

    move-object/from16 v1, p0

    invoke-static/range {v1 .. v6}, Lar/miquincena/QuincenaWidget;->texto(Landroid/content/Context;Landroid/widget/RemoteViews;Ljava/lang/String;Ljava/lang/String;IZ)V

    .line 221
    const-string v8, "w_monto"

    const/4 v11, 0x1

    move-object/from16 v6, p0

    move-object v7, v2

    invoke-static/range {v6 .. v11}, Lar/miquincena/QuincenaWidget;->texto(Landroid/content/Context;Landroid/widget/RemoteViews;Ljava/lang/String;Ljava/lang/String;IZ)V

    .line 223
    const-string v1, "w_mas"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v3

    if-eqz v13, :cond_10

    const/4 v1, 0x0

    :goto_7
    invoke-virtual {v2, v3, v1}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 224
    if-eqz v13, :cond_3

    .line 225
    const-string v1, "w_mas_fondo"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v1

    const-string v3, "setColorFilter"

    move/from16 v0, v18

    invoke-virtual {v2, v1, v3, v0}, Landroid/widget/RemoteViews;->setInt(ILjava/lang/String;I)V

    .line 226
    const-string v1, "w_mas_cruz"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v1

    const-string v3, "setColorFilter"

    move/from16 v0, v19

    invoke-virtual {v2, v1, v3, v0}, Landroid/widget/RemoteViews;->setInt(ILjava/lang/String;I)V

    .line 227
    const-string v1, "w_mas"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v1

    const-string v3, "new"

    move-object/from16 v0, p0

    invoke-static {v0, v3}, Lar/miquincena/QuincenaWidget;->abrir(Landroid/content/Context;Ljava/lang/String;)Landroid/app/PendingIntent;

    move-result-object v3

    invoke-virtual {v2, v1, v3}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V

    .line 228
    const/4 v1, 0x1

    move/from16 v0, p1

    if-eq v0, v1, :cond_2

    const/4 v1, 0x3

    move/from16 v0, p1

    if-ne v0, v1, :cond_3

    :cond_2
    const-string v1, "w_mas_texto"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v1

    move/from16 v0, v19

    invoke-virtual {v2, v1, v0}, Landroid/widget/RemoteViews;->setTextColor(II)V

    .line 230
    :cond_3
    if-nez p1, :cond_4

    const-string v1, "w_sello"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v3

    const/16 v1, 0xe6

    move/from16 v0, p2

    if-ge v0, v1, :cond_11

    const/16 v1, 0x8

    :goto_8
    invoke-virtual {v2, v3, v1}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 231
    :cond_4
    const/4 v1, 0x1

    move/from16 v0, p1

    if-ne v0, v1, :cond_5

    .line 232
    const-string v3, "w_horas"

    if-eqz v20, :cond_12

    const-string v4, ""

    :goto_9
    move-object/from16 v1, p0

    move/from16 v6, v17

    invoke-static/range {v1 .. v6}, Lar/miquincena/QuincenaWidget;->texto(Landroid/content/Context;Landroid/widget/RemoteViews;Ljava/lang/String;Ljava/lang/String;IZ)V

    .line 233
    const-string v8, "w_cobro"

    if-eqz v20, :cond_13

    const-string v9, ""

    :goto_a
    move-object/from16 v6, p0

    move-object v7, v2

    move v11, v12

    invoke-static/range {v6 .. v11}, Lar/miquincena/QuincenaWidget;->texto(Landroid/content/Context;Landroid/widget/RemoteViews;Ljava/lang/String;Ljava/lang/String;IZ)V

    .line 235
    :cond_5
    const/4 v1, 0x2

    move/from16 v0, p1

    if-ne v0, v1, :cond_6

    const-string v3, "w_horas"

    if-eqz v20, :cond_14

    const-string v4, ""

    :goto_b
    move-object/from16 v1, p0

    move/from16 v6, v17

    invoke-static/range {v1 .. v6}, Lar/miquincena/QuincenaWidget;->texto(Landroid/content/Context;Landroid/widget/RemoteViews;Ljava/lang/String;Ljava/lang/String;IZ)V

    .line 236
    :cond_6
    const/4 v1, 0x3

    move/from16 v0, p1

    if-ne v0, v1, :cond_16

    .line 237
    const-string v1, "w_tres"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v3

    if-eqz v17, :cond_15

    const/4 v1, 0x0

    :goto_c
    invoke-virtual {v2, v3, v1}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 238
    const/4 v1, 0x3

    new-array v3, v1, [Ljava/lang/String;

    const/4 v1, 0x0

    const-string v4, "jornadas"

    aput-object v4, v3, v1

    const/4 v1, 0x1

    const-string v4, "horas"

    aput-object v4, v3, v1

    const/4 v1, 0x2

    const-string v4, "extras"

    aput-object v4, v3, v1

    .line 239
    const/4 v1, 0x0

    :goto_d
    const/4 v4, 0x3

    if-ge v1, v4, :cond_16

    if-eqz v17, :cond_16

    .line 240
    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    const-string v6, "w_l"

    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v4

    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v4

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v4

    const-string v6, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v4, v6}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v4

    invoke-virtual {v2, v4, v5}, Landroid/widget/RemoteViews;->setTextColor(II)V

    .line 241
    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    const-string v6, "w_n"

    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v4

    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object v4

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v8

    aget-object v4, v3, v1

    invoke-virtual {v14, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    const/4 v11, 0x1

    move-object/from16 v6, p0

    move-object v7, v2

    invoke-static/range {v6 .. v11}, Lar/miquincena/QuincenaWidget;->texto(Landroid/content/Context;Landroid/widget/RemoteViews;Ljava/lang/String;Ljava/lang/String;IZ)V

    .line 239
    add-int/lit8 v1, v1, 0x1

    goto :goto_d

    .line 216
    :cond_7
    const/4 v1, 0x0

    move/from16 v20, v1

    goto/16 :goto_0

    :cond_8
    const/4 v1, 0x0

    move/from16 v17, v1

    goto/16 :goto_1

    :cond_9
    const/4 v1, 0x0

    move/from16 v16, v1

    goto/16 :goto_2

    .line 217
    :cond_a
    const/4 v1, 0x0

    move v12, v1

    goto/16 :goto_3

    :cond_b
    const/4 v1, 0x0

    move v13, v1

    goto/16 :goto_4

    .line 218
    :cond_c
    const/4 v1, 0x1

    move/from16 v0, p1

    if-ne v0, v1, :cond_d

    const-string v1, "titulo"

    :goto_e
    invoke-virtual {v14, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    goto/16 :goto_5

    :cond_d
    const-string v1, "largo"

    goto :goto_e

    .line 219
    :cond_e
    const/4 v1, 0x1

    move/from16 v0, p1

    if-ne v0, v1, :cond_f

    const-string v1, "corto"

    :goto_f
    invoke-virtual {v14, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    goto/16 :goto_6

    :cond_f
    const-string v1, "monto"

    goto :goto_f

    .line 223
    :cond_10
    const/16 v1, 0x8

    goto/16 :goto_7

    .line 230
    :cond_11
    const/4 v1, 0x0

    goto/16 :goto_8

    .line 232
    :cond_12
    const-string v1, "renglon2"

    invoke-virtual {v14, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    goto/16 :goto_9

    .line 233
    :cond_13
    const-string v1, "cobro"

    invoke-virtual {v14, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    goto/16 :goto_a

    .line 235
    :cond_14
    const-string v1, "renglon"

    invoke-virtual {v14, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v4

    goto/16 :goto_b

    .line 237
    :cond_15
    const/16 v1, 0x8

    goto/16 :goto_c

    .line 244
    :cond_16
    const/4 v1, 0x2

    move/from16 v0, p1

    if-eq v0, v1, :cond_17

    const/4 v1, 0x3

    move/from16 v0, p1

    if-ne v0, v1, :cond_18

    .line 245
    :cond_17
    const-string v1, "w_dias"

    const-string v3, "id"

    move-object/from16 v0, p0

    invoke-static {v0, v1, v3}, Lar/miquincena/QuincenaWidget;->res(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)I

    move-result v3

    .line 246
    if-eqz v16, :cond_19

    const/4 v1, 0x0

    :goto_10
    invoke-virtual {v2, v3, v1}, Landroid/widget/RemoteViews;->setViewVisibility(II)V

    .line 247
    if-eqz v16, :cond_18

    .line 248
    const/4 v1, 0x3

    move/from16 v0, p1

    if-ne v0, v1, :cond_1a

    const/4 v12, 0x1

    :goto_11
    const/4 v1, 0x3

    move/from16 v0, p1

    if-ne v0, v1, :cond_1b

    const/16 v1, 0x24

    :goto_12
    sub-int v13, p2, v1

    move-object/from16 v11, p0

    move/from16 v16, v10

    move/from16 v17, v5

    invoke-static/range {v11 .. v19}, Lar/miquincena/QuincenaWidget;->grilla(Landroid/content/Context;ZILorg/json/JSONObject;Lorg/json/JSONObject;IIII)Landroid/graphics/Bitmap;

    move-result-object v1

    invoke-virtual {v2, v3, v1}, Landroid/widget/RemoteViews;->setImageViewBitmap(ILandroid/graphics/Bitmap;)V

    .line 249
    const-string v1, "voz"

    invoke-virtual {v14, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v2, v3, v1}, Landroid/widget/RemoteViews;->setContentDescription(ILjava/lang/CharSequence;)V

    .line 252
    :cond_18
    return-object v2

    .line 246
    :cond_19
    const/16 v1, 0x8

    goto :goto_10

    .line 248
    :cond_1a
    const/4 v12, 0x0

    goto :goto_11

    :cond_1b
    const/16 v1, 0x20

    goto :goto_12
.end method


# virtual methods
.method public onAppWidgetOptionsChanged(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;ILandroid/os/Bundle;)V
    .locals 2

    .prologue
    .line 72
    invoke-virtual {p0}, Lar/miquincena/QuincenaWidget;->tipo()I

    move-result v0

    invoke-static {p1}, Lar/miquincena/QuincenaWidget;->datos(Landroid/content/Context;)Lorg/json/JSONObject;

    move-result-object v1

    invoke-static {p1, p2, p3, v0, v1}, Lar/miquincena/QuincenaWidget;->pintar(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;IILorg/json/JSONObject;)V

    .line 73
    return-void
.end method

.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 2

    .prologue
    .line 58
    if-nez p2, :cond_1

    const/4 v0, 0x0

    .line 59
    :goto_0
    const-string v1, "ar.miquincena.WIDGET"

    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_0

    const-string v1, "android.intent.action.TIME_SET"

    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_0

    const-string v1, "android.intent.action.TIMEZONE_CHANGED"

    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_2

    :cond_0
    invoke-static {p1}, Lar/miquincena/QuincenaWidget;->todos(Landroid/content/Context;)V

    .line 61
    :goto_1
    return-void

    .line 58
    :cond_1
    invoke-virtual {p2}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    move-result-object v0

    goto :goto_0

    .line 60
    :cond_2
    invoke-super {p0, p1, p2}, Landroid/appwidget/AppWidgetProvider;->onReceive(Landroid/content/Context;Landroid/content/Intent;)V

    goto :goto_1
.end method

.method public onUpdate(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .locals 5

    .prologue
    .line 65
    invoke-static {p1}, Lar/miquincena/QuincenaWidget;->datos(Landroid/content/Context;)Lorg/json/JSONObject;

    move-result-object v1

    .line 66
    array-length v2, p3

    const/4 v0, 0x0

    :goto_0
    if-ge v0, v2, :cond_0

    aget v3, p3, v0

    invoke-virtual {p0}, Lar/miquincena/QuincenaWidget;->tipo()I

    move-result v4

    invoke-static {p1, p2, v3, v4, v1}, Lar/miquincena/QuincenaWidget;->pintar(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;IILorg/json/JSONObject;)V

    add-int/lit8 v0, v0, 0x1

    goto :goto_0

    .line 67
    :cond_0
    invoke-static {p1}, Lar/miquincena/QuincenaWidget;->programar(Landroid/content/Context;)V

    .line 68
    return-void
.end method

.method tipo()I
    .locals 1

    .prologue
    .line 47
    const/4 v0, 0x2

    return v0
.end method
