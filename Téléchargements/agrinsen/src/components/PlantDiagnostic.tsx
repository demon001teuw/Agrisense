import { useState, useRef } from "react";
import { Camera, Upload, Loader2, CheckCircle2, AlertCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Camera as CameraPro } from "react-camera-pro";

interface PlantDiagnosticProps {
  language: string;
}

const translations = {
  fr: {
    title: "Diagnostic des Plantes",
    subtitle: "Prenez une photo ou sélectionnez une image",
    takePhoto: "Prendre une photo",
    uploadImage: "Choisir une image",
    analyzing: "Analyse en cours...",
    result: "Résultat de l'analyse",
    healthy: "Plante en bonne santé",
    disease: "Maladie détectée",
    recommendations: "Recommandations",
    confidence: "Confiance",
  },
  en: {
    title: "Plant Diagnostic",
    subtitle: "Take a photo or select an image",
    takePhoto: "Take a photo",
    uploadImage: "Choose an image",
    analyzing: "Analyzing...",
    result: "Analysis Result",
    healthy: "Healthy plant",
    disease: "Disease detected",
    recommendations: "Recommendations",
    confidence: "Confidence",
  },
  wo: {
    title: "Xët Gi Mbay Yi",
    subtitle: "Rëddal foto walla tànnal benn nataal",
    takePhoto: "Rëddal foto",
    uploadImage: "Tànnal nataal",
    analyzing: "Dafay xët...",
    result: "Li ñu gis",
    healthy: "Mbay bi baax na",
    disease: "Feebar bi am",
    recommendations: "Waxtaan",
    confidence: "Gëm",
  },
  ff: {
    title: "Yiytude Golle",
    subtitle: "Ƴam natal walla suɓo natal",
    takePhoto: "Ƴam natal",
    uploadImage: "Suɓo natal",
    analyzing: "Nana yiytoo...",
    result: "Wonde yiytude",
    healthy: "Golle moƴƴii",
    disease: "Golle aayii",
    recommendations: "Tintinol",
    confidence: "Goongɗinaade",
  },
};

export function PlantDiagnostic({ language }: PlantDiagnosticProps) {
  const t = translations[language as keyof typeof translations] || translations.fr;
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const cameraRef = useRef<any>(null);


  const startCamera = () => {
    setCameraOpen(true);
  };

  const stopCamera = () => {
    setCameraOpen(false);
  };

  const takePhoto = () => {
    if (cameraRef.current) {
      const photo = cameraRef.current.takePhoto();
      console.log('Photo taken:', photo);
      setCapturedImage(photo);
      stopCamera();
    }
  };

  const handleAnalysis = async (type: 'camera' | 'upload', imageBlob?: Blob) => {
    setAnalyzing(true);
    setResult(null);

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Mock result with African crop diseases
    const diseases = [
      {
        name: 'Mildiou de la tomate',
        recommendations: [
          'Traitement bio: pulvérisation de bouillie bordelaise (sulfate de cuivre)',
          'Améliorer espacement entre plants (60-80cm) pour aération',
          'Arroser au pied uniquement, éviter mouillage feuilles',
          'Retirer immédiatement feuilles infectées et brûler',
          'Appliquer traitement préventif tous les 15 jours',
        ],
      },
      {
        name: 'Charançon du mil',
        recommendations: [
          'Traitement poudre de neem (azadirachtine naturelle)',
          'Stockage grains dans conteneurs hermétiques',
          'Séchage optimal des récoltes (12% humidité max)',
          'Rotation des cultures avec légumineuses',
          'Désinfection greniers avec fumigation naturelle',
        ],
      },
      {
        name: 'Virose mosaïque du manioc',
        recommendations: [
          'Utiliser boutures certifiées saines uniquement',
          'Détruire plants infectés pour éviter propagation',
          'Contrôle mouches blanches (vecteurs) avec savon noir',
          'Rotation parcelles, éviter replantation même zone',
          'Variétés résistantes recommandées: TMS 30572',
        ],
      },
      {
        name: 'Cercosporiose de l\'arachide',
        recommendations: [
          'Traitement fongicide mancozèbe dès premiers symptômes',
          'Rotation arachide/céréales (3-4 ans minimum)',
          'Élimination résidus cultures précédentes',
          'Variétés tolérantes: 55-437, Fleur 11',
          'Semis groupés pour réduire période exposition',
        ],
      },
    ];

    const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
    const mockResult = {
      status: Math.random() > 0.3 ? 'disease' : 'healthy',
      disease: randomDisease.name,
      confidence: Math.floor(Math.random() * 15 + 85),
      recommendations: randomDisease.recommendations,
    };

    setResult(mockResult);
    setAnalyzing(false);

    toast.success("Analyse terminée!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-4 space-y-6">
      {/* Header */}
      <div className="text-center mb-8 pt-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4 shadow-lg">
          <Camera className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">{t.title}</h1>
        <p className="text-base text-muted-foreground max-w-md mx-auto">{t.subtitle}</p>
      </div>

      {/* Camera Interface */}
      {cameraOpen && (
        <Card className="p-6 mb-6 shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <CameraPro
              ref={cameraRef}
              aspectRatio={16 / 9}
              facingMode="environment"
              errorMessages={{
                noCameraAccessible: "Aucune caméra accessible",
                permissionDenied: "Permission refusée",
                switchCamera: "Impossible de changer de caméra",
                canvas: "Erreur canvas"
              }}
            />
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                📷 Caméra active
              </div>
            </div>
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
              <Button
                onClick={takePhoto}
                className="bg-white text-black hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-200 rounded-full px-6 py-3"
                size="lg"
              >
                <Camera className="h-6 w-6 mr-2" />
                📸 Capturer
              </Button>
              <Button
                onClick={stopCamera}
                variant="outline"
                className="bg-red-500/90 text-white border-red-400 hover:bg-red-600 shadow-lg hover:shadow-xl transition-all duration-200 rounded-full px-6 py-3"
                size="lg"
              >
                <X className="h-6 w-6 mr-2" />
                Annuler
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Captured Image Preview */}
      {capturedImage && !analyzing && !result && (
        <Card className="p-6 mb-6 shadow-xl border-0 bg-white/95 backdrop-blur-sm max-w-lg mx-auto">
          <div className="text-center space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Photo capturée</h3>
              <p className="text-muted-foreground">Vérifiez l'image avant l'analyse</p>
            </div>
            <div className="relative">
              <img
                src={capturedImage}
                alt="Image capturée"
                className="w-full rounded-xl shadow-2xl border-4 border-white"
              />
              <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-2 shadow-lg">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => {
                  // Convert base64 to blob for analysis
                  fetch(capturedImage)
                    .then(res => res.blob())
                    .then(blob => handleAnalysis('camera', blob))
                    .catch(error => {
                      console.error('Error converting photo to blob:', error);
                      toast.error("Erreur lors de l'analyse de l'image");
                    });
                }}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 px-8 py-3 rounded-full"
              >
                <CheckCircle2 className="h-5 w-5 mr-2" />
                Analyser l'image
              </Button>
              <Button
                onClick={() => setCapturedImage(null)}
                variant="outline"
                className="border-2 border-gray-300 hover:border-gray-400 shadow-lg hover:shadow-xl transition-all duration-200 px-8 py-3 rounded-full"
              >
                <X className="h-5 w-5 mr-2" />
                Reprendre
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Action Buttons */}
      {!analyzing && !result && !cameraOpen && !capturedImage && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Card className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-green-300 group" onClick={startCamera}>
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Camera className="h-10 w-10 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">{t.takePhoto}</h3>
                <p className="text-sm text-muted-foreground">Utilisez votre caméra pour capturer une photo en direct</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-blue-300 group" onClick={() => handleAnalysis('upload')}>
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Upload className="h-10 w-10 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">{t.uploadImage}</h3>
                <p className="text-sm text-muted-foreground">Sélectionnez une image depuis votre galerie</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Analyzing State */}
      {analyzing && (
        <Card className="p-10 shadow-2xl border-0 bg-white/95 backdrop-blur-sm max-w-md mx-auto">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <Loader2 className="h-12 w-12 text-white animate-spin" />
              </div>
              <div className="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-1">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="text-center space-y-2">
              <p className="text-xl font-bold text-foreground">{t.analyzing}</p>
              <p className="text-sm text-muted-foreground">Analyse IA en cours...</p>
            </div>
            <div className="w-full space-y-2">
              <div className="w-full h-3 bg-muted rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-gradient-to-r from-green-400 to-blue-500 animate-pulse rounded-full" style={{ width: '70%' }} />
              </div>
              <p className="text-xs text-center text-muted-foreground">Étape 2/3 : Analyse des caractéristiques</p>
            </div>
          </div>
        </Card>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-6 animate-in fade-in duration-700 max-w-2xl mx-auto">
          <Card className={`p-6 shadow-xl border-0 ${result.status === 'healthy' ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-200' : 'bg-gradient-to-br from-red-50 to-red-100 border-red-200'}`}>
            <div className="flex items-center gap-4 mb-4">
              {result.status === 'healthy' ? (
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="h-7 w-7 text-white" />
                </div>
              ) : (
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                  <AlertCircle className="h-7 w-7 text-white" />
                </div>
              )}
              <div>
                <h2 className="text-2xl font-bold text-foreground">{t.result}</h2>
                <p className="text-sm text-muted-foreground">
                  {t.confidence}: {result.confidence}%
                </p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-inner">
              <p className="font-bold text-lg text-foreground mb-2">
                {result.status === 'healthy' ? t.healthy : t.disease}
              </p>
              {result.status === 'disease' && (
                <p className="text-base text-muted-foreground font-medium">{result.disease}</p>
              )}
            </div>
          </Card>

          {result.status === 'disease' && (
            <Card className="p-6 shadow-xl border-0 bg-white/95 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{t.recommendations}</h3>
              </div>
              <div className="space-y-3">
                {result.recommendations.map((rec: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 hover:shadow-md transition-all duration-200"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-lg">
                      {index + 1}
                    </div>
                    <p className="text-foreground leading-relaxed">{rec}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => {
                setResult(null);
                setCapturedImage(null);
              }}
              className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white shadow-lg hover:shadow-xl transition-all duration-200 px-8 py-3 rounded-full"
              variant="outline"
            >
              <X className="h-5 w-5 mr-2" />
              Nouvelle analyse
            </Button>
            <Button
              onClick={() => {
                // Share functionality could be added here
                toast.success("Fonctionnalité de partage bientôt disponible!");
              }}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 px-8 py-3 rounded-full"
            >
              Partager
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
