"use client";

import { useEffect, useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getCensusData } from '@/app/actions';
import type { CensusData } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin, Search, User, Fingerprint, Phone, BookText } from 'lucide-react';

const districts = ["Todos", "Socabaya", "Mollebaya", "Quequeña", "Yarabamba", "Pocsi", "Polobaya"];

function DirectorySkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="shadow-lg">
                    <CardHeader>
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                    <CardFooter>
                        <Skeleton className="h-10 w-28" />
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}

export function Directory() {
  const [data, setData] = useState<CensusData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('Todos');

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      setError(null);
      const result = await getCensusData();
      if (result.data) {
        setData(result.data);
      } else {
        setError(result.error || "Ocurrió un error desconocido.");
      }
      setIsLoading(false);
    }
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchesDistrict = selectedDistrict === 'Todos' || item.district === selectedDistrict;
      const matchesSearch = searchTerm === '' || 
        item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.dni.includes(searchTerm);
      return matchesDistrict && matchesSearch;
    });
  }, [data, searchTerm, selectedDistrict]);

  if (error) {
    return <div className="text-center text-destructive">{error}</div>;
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">
        <Card className="shadow-lg">
            <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                            placeholder="Buscar por nombre o DNI..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
                        <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                            <SelectTrigger className="pl-10">
                                <SelectValue placeholder="Filtrar por distrito" />
                            </SelectTrigger>
                            <SelectContent>
                                {districts.map(d => (
                                    <SelectItem key={d} value={d}>{d}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardContent>
        </Card>

        {isLoading ? <DirectorySkeleton /> : (
            filteredData.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredData.map(item => (
                        <Card key={item.id} className="shadow-lg flex flex-col">
                            <CardHeader>
                                <CardTitle className="font-headline flex items-center gap-2"><User />{item.fullName}</CardTitle>
                                <CardDescription className="flex items-center gap-2 pt-1"><Fingerprint size={16}/> DNI: {item.dni}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3 flex-grow">
                                {item.phone && <p className="flex items-center gap-2 text-sm text-muted-foreground"><Phone size={16} />{item.phone}</p>}
                                <p className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin size={16} />{item.district}</p>
                                {item.observations && <p className="flex items-start gap-2 text-sm"><BookText size={16} className="mt-1 shrink-0"/> <span className="italic">"{item.observations}"</span></p>}
                            </CardContent>
                            <CardFooter>
                                {item.latitude && item.longitude && (
                                    <Button asChild variant="outline">
                                        <a href={`https://www.google.com/maps/search/?api=1&query=${item.latitude},${item.longitude}`} target="_blank" rel="noopener noreferrer">
                                            <MapPin className="mr-2 h-4 w-4"/>
                                            Ver en Mapa
                                        </a>
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    ))}
                 </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-muted-foreground">No se encontraron resultados para su búsqueda.</p>
                </div>
            )
        )}
    </div>
  )
}
