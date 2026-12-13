plugins {
    id("com.android.application")
}

android {
    namespace = "br.com.cadernoengenheiro"
    compileSdk = 36

    defaultConfig {
        applicationId = "br.com.cadernoengenheiro"
        minSdk = 26
        targetSdk = 36
        versionCode = 11
        versionName = "2.2"
    }

    // O app em si e a pasta ../../web (HTML/JS). A pasta web/test nao vai para o APK.
    sourceSets {
        getByName("main") {
            assets.srcDirs("../../web")
        }
    }
    androidResources {
        ignoreAssetsPattern = "!test:!.svn:!.git:!.*:<dir>_*:!CVS:!thumbs.db:!*~"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
            // assinado com a chave de debug local para instalar direto no celular (uso pessoal)
            signingConfig = signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
