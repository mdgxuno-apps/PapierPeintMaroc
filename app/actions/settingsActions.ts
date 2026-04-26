"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getSettings() {
  const settings = await prisma.settings.findUnique({
    where: { id: "default" }
  });
  
  if (!settings) {
    return await prisma.settings.create({
      data: {
        id: "default",
      }
    });
  }
  
  return settings;
}

export async function updateSettings(formData: FormData) {
  const storeName = formData.get("storeName") as string;
  const contactEmail = formData.get("contactEmail") as string;
  const promoMessage = formData.get("promoMessage") as string;
  const instagramUrl = formData.get("instagramUrl") as string;
  const whatsappNumber = formData.get("whatsappNumber") as string;

  const updateData: any = {
    storeName,
    contactEmail,
    promoMessage,
    instagramUrl,
    whatsappNumber,
  };

  const imageKeys = ["heroImage1", "heroImage2", "heroImage3"] as const;
  for (const key of imageKeys) {
    const file = formData.get(key) as File | null;
    if (file && file.size > 0 && typeof file.arrayBuffer === 'function') {
      try {
         const arrayBuffer = await file.arrayBuffer();
         const buffer = Buffer.from(arrayBuffer);
         const base64String = `data:${file.type};base64,${buffer.toString('base64')}`;
         updateData[key] = base64String;
      } catch (e) {
         console.error(`Failed to process ${key}`, e);
      }
    }
  }

  const settings = await prisma.settings.upsert({
    where: { id: "default" },
    update: updateData,
    create: {
      id: "default",
      ...updateData
    }
  });

  revalidatePath("/");
  revalidatePath("/admin/settings");
  
  return settings;
}
