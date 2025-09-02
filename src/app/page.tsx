import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CensusForm } from "@/components/census-form";
import { Directory } from "@/components/directory";
import { LogoIcon } from "@/components/icons";

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8">
      <header className="flex flex-col items-center justify-center mb-8 text-center">
        <div className="flex items-center gap-3">
            <LogoIcon className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                Registro App
            </h1>
        </div>
        <p className="mt-2 text-lg text-muted-foreground">
          Gestión de datos de censo poblacional
        </p>
      </header>
      
      <Tabs defaultValue="form" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="form">Formulario</TabsTrigger>
          <TabsTrigger value="directory">Directorio</TabsTrigger>
        </TabsList>
        <TabsContent value="form" className="mt-6">
          <CensusForm />
        </TabsContent>
        <TabsContent value="directory" className="mt-6">
          <Directory />
        </TabsContent>
      </Tabs>
    </main>
  );
}
