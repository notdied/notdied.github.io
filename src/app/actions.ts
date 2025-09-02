"use server";

import { z } from "zod";
import type { CensusData } from "@/lib/types";

// Placeholder for the Google Apps Script Web App URL.
// IMPORTANT: Replace this with your actual Web App URL in an environment variable.
const GOOGLE_SHEET_WEB_APP_URL = process.env.GOOGLE_SHEET_WEB_APP_URL || '';

const formSchema = z.object({
  fullName: z.string().min(3, "El nombre completo es requerido."),
  dni: z.string().length(8, "El DNI debe tener 8 dígitos."),
  phone: z.string().optional(),
  district: z.string().min(1, "El distrito es requerido."),
  observations: z.string().optional(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
});

// Mock data store. In a real scenario, this would be your Google Sheet.
let mockDatabase: CensusData[] = [];

export async function getCensusData(): Promise<{ data?: CensusData[]; error?: string }> {
  // In a real application, you would fetch from your Google Apps Script endpoint.
  // For example:
  /*
  if (!GOOGLE_SHEET_WEB_APP_URL) {
    return { error: "Google Sheet URL is not configured." };
  }
  try {
    const response = await fetch(`${GOOGLE_SHEET_WEB_APP_URL}?action=read`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    return { data: result.data };
  } catch (error) {
    console.error("Failed to fetch census data:", error);
    return { error: "No se pudieron cargar los datos del censo." };
  }
  */

  // Using mock data for demonstration purposes.
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
  return { data: mockDatabase };
}

export async function submitCensusForm(
  data: z.infer<typeof formSchema>
): Promise<{ success: boolean; message: string }> {
  // In a real application, you would POST to your Google Apps Script endpoint.
  /*
  if (!GOOGLE_SHEET_WEB_APP_URL) {
    return { success: false, message: "Google Sheet URL is not configured." };
  }
  try {
    const response = await fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: "POST",
      body: JSON.stringify({ ...data, action: "create" }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }

    const result = await response.json();
    if(result.status === 'success') {
        return { success: true, message: "Datos enviados correctamente." };
    } else {
        return { success: false, message: result.message || "Un error desconocido ocurrió." };
    }

  } catch (error) {
    console.error("Failed to submit census data:", error);
    return { success: false, message: "No se pudieron enviar los datos." };
  }
  */

  // Using mock data for demonstration purposes.
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
  const newEntry: CensusData = {
    ...data,
    id: (mockDatabase.length + 1).toString(),
    timestamp: new Date().toISOString(),
  };
  mockDatabase.push(newEntry);

  return { success: true, message: "Datos enviados correctamente." };
}
