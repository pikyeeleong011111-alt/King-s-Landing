import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Laptop, Apple, Smartphone, AlertCircle, Download } from 'lucide-react';

const InstallationGuideSection = () => {
  return (
    <section id="install" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 flex items-center justify-center">
            <Download className="h-8 w-8 mr-3 text-primary"/>
            How to Install 888KING
          </h2>
          <p className="text-muted-foreground mt-4 max-w-3xl mx-auto">
            Installing 888KING is simple, but we know sometimes new players may feel confused. Don’t worry—we’ve made it easy for everyone, whether you are using PC (Windows), iOS, or Android. Follow the steps below to get started quickly!
          </p>
        </div>

        <Tabs defaultValue="pc" className="w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pc"><Laptop className="mr-2"/>PC (Windows)</TabsTrigger>
            <TabsTrigger value="ios"><Apple className="mr-2"/>iOS (iPhone/iPad)</TabsTrigger>
            <TabsTrigger value="android"><Smartphone className="mr-2"/>Android (APK)</TabsTrigger>
          </TabsList>
          
          <TabsContent value="pc" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">How to Download for PC (Windows)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <ul className="list-decimal list-inside space-y-2">
                    <li>Visit the official 888KING website. Make sure it’s the real one, not an unofficial link.</li>
                    <li>Find the PC Version Download button on the homepage or in the “Download” section.</li>
                    <li>Click to download the installer file, then open it. If Windows asks whether it’s safe, choose Yes—it’s safe.</li>
                    <li>Follow the setup wizard and click Next until the installation is complete.</li>
                    <li>Once done, you can log in with your account and start playing 888KING directly on your PC.</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ios" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">How to Download for iOS (iPhone / iPad)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p className="font-bold text-accent">iOS users, remember: you won’t find 888KING in the App Store. Always download it from the official 888KING website.</p>
                <ul className="list-decimal list-inside space-y-2">
                    <li>Tap the iOS installation link to start downloading.</li>
                    <li>If you see “Untrusted Developer,” don’t panic. Just go to: <br/> <strong className="font-semibold text-foreground">Settings &gt; General &gt; Device Management</strong> and select Trust for the 888KING app.</li>
                    <li>Return to your home screen, open the app, and you’re ready to enjoy 888KING on iOS!</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="android" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">How to Download for Android (APK)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p className="font-bold">Android users need to download the 888KING APK file from the official website.</p>
                <ul className="list-decimal list-inside space-y-2">
                    <li>After downloading, if your phone says “File can’t be installed,” it’s because you need to enable Unknown Sources.</li>
                    <li>Go to: <strong className="font-semibold text-foreground">Settings &gt; Security &gt; Unknown Sources</strong> and allow it.</li>
                    <li>Open the APK file, tap Install, and wait for it to finish.</li>
                    <li>Launch the app and log in to start playing.</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-12 max-w-4xl mx-auto bg-secondary/30">
            <CardHeader>
                <CardTitle className="flex items-center font-headline"><AlertCircle className="h-6 w-6 mr-3 text-primary"/>Extra Tips</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-2">
                <p>✅ 888KING is lightweight and runs smoothly on most modern devices, so no need to worry about performance.</p>
                <p>✅ Always download from the official 888KING site to keep your account safe and secure.</p>
                <p>✅ These steps are specially simplified for Papua players, so you can enjoy the game without any trouble.</p>
            </CardContent>
        </Card>

      </div>
    </section>
  );
};

export default InstallationGuideSection;
