import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ShortletDetailView from "@/components/ShorletDetailView";

const DEFAULT_PHONE = "09061429601";

function toWhatsappNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("234")) return digits;
  if (digits.startsWith("0")) return `234${digits.slice(1)}`;
  if (digits.length === 10) return `234${digits}`;
  return digits;
}

const getShortlet = cache(async (slug: string) => {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("shortlets")
    .select(
      `
      id,
      slug,
      name,
      location,
      bedrooms,
      apartment_type,
      amenities,
      contact_phone,
      created_at,
      shortlet_images (
        id,
        image_url,
        display_order
      )
    `,
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const shortlet = await getShortlet(decodeURIComponent(slug));
  if (!shortlet) return { title: "Shortlet not found" };

  const description = `${shortlet.bedrooms} bedroom ${shortlet.apartment_type} in ${shortlet.location}`;
  const cover = [...(shortlet.shortlet_images ?? [])].sort(
    (a, b) => a.display_order - b.display_order,
  )[0]?.image_url;

  return {
    title: shortlet.name,
    description,
    openGraph: {
      title: shortlet.name,
      description,
      images: cover ? [{ url: cover }] : undefined,
    },
  };
}

export default async function ShortletDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shortlet = await getShortlet(decodeURIComponent(slug));

  if (!shortlet) notFound();

  const images = [...(shortlet.shortlet_images ?? [])].sort(
    (a, b) => a.display_order - b.display_order,
  );

  const phone = shortlet.contact_phone || DEFAULT_PHONE;
  const wa = toWhatsappNumber(phone);
  const text = `Hello, I am interested in booking ${shortlet.name} in ${shortlet.location}.`;

  return (
    <ShortletDetailView
      name={shortlet.name}
      location={shortlet.location}
      bedrooms={shortlet.bedrooms}
      apartmentType={shortlet.apartment_type}
      amenities={shortlet.amenities ?? []}
      images={images}
      phone={phone}
      whatsappHref={`https://wa.me/${wa}?text=${encodeURIComponent(text)}`}
      telHref={`tel:+${wa}`}
    />
  );
}
