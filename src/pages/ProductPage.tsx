/* eslint-disable @typescript-eslint/no-explicit-any */
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Product } from "@/types/product";

interface Props {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  onAdd(product: Product): void;
}

export function ProductPage({ products, setProducts, onAdd }: Props) {
  const { id } = useParams();
  const nav = useNavigate();

  const product = products.find((p) => p.id === id)!;
  const [local, setLocal] = useState<Product>(product);
  const [edit, setEdit] = useState(false);

  function save() {
    setProducts((ps) => ps.map((p) => (p.id === id ? local : p)));
    setEdit(false);
  }

  return (
    <div className="bg-gradient-to-br from-stone-50 via-neutral-50 to-amber-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-10 py-16">
        <button
          onClick={() => nav(-1)}
          className="text-sm text-slate-500 mb-8 hover:text-slate-800"
        >
          ← Back
        </button>

        {/* TOP */}

        <div className="grid md:grid-cols-2 gap-16">
          <Carousel className="relative">
            <CarouselContent className="rounded-3xl">
              {product.images.map((img, i) => (
                <CarouselItem key={i}>
                  <img
                    src={img}
                    className="h-[420px] w-full object-cover rounded-3xl shadow-lg"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* PREV */}
            <CarouselPrevious
              className="
                absolute left-4 top-1/2 -translate-y-1/2
                bg-[#f5f1e8]/90 hover:bg-[#eae4d6]
                text-slate-800
                border border-black/5
                shadow-md
                backdrop-blur
                rounded-full
              "
            />

            {/* NEXT */}
            <CarouselNext
              className="
                absolute right-4 top-1/2 -translate-y-1/2
                bg-[#f5f1e8]/90 hover:bg-[#eae4d6]
                text-slate-800
                border border-black/5
                shadow-md
                backdrop-blur
                rounded-full
              "
            />
          </Carousel>

          <div className="space-y-6">
            <h1 className="text-4xl font-medium text-slate-900">
              {product.name}
            </h1>

            <p className="text-emerald-700 text-2xl font-semibold">
              ₹{product.price}
            </p>

            <p className="text-slate-600 leading-relaxed">
              {product.description}
            </p>

            <p className="text-sm text-slate-400">{product.details}</p>

            <div className="flex gap-6 text-sm text-slate-500">
              <span>❤️ {product.likes}</span>
              <span>{product.reviews.length} reviews</span>
              <span>{product.quantity} in stock</span>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => onAdd(product)}
                className="bg-emerald-700 text-white px-8 py-3 rounded-lg shadow hover:bg-emerald-600 transition"
              >
                Add to Cart
              </button>

              <button
                onClick={() => setEdit(true)}
                className="border border-emerald-700 text-emerald-700 px-8 py-3 rounded-lg hover:bg-emerald-50 transition"
              >
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* INFO CARDS */}

        <div className="grid md:grid-cols-3 gap-10 mt-20">
          <InfoCard title="Product">
            <Row label="Stock" value={product.quantity.toString()} />
            <Row label="Likes" value={product.likes.toString()} />
          </InfoCard>

          <InfoCard title="Seller">
            <Row label="Name" value={product.seller.name} />
            <Row label="Address" value={product.seller.address} />
            <Row label="Contact" value={product.seller.contact} />
          </InfoCard>

          <InfoCard title="Reviews">
            <Row label="Total" value={product.reviews.length.toString()} />
          </InfoCard>
        </div>
      </div>

      {/* EDIT MODAL */}
      {edit && (
        <div className="fixed inset-0 bg-black/50 grid place-items-center z-50 text-black">
          <div className="bg-white p-8 rounded-3xl w-[420px] space-y-4 max-h-[90vh] overflow-y-auto shadow-xl">
            <h3 className="font-medium text-xl text-slate-800">Edit Product</h3>

            <Input
              label="Name"
              value={local.name}
              onChange={(v: any) => setLocal({ ...local, name: v })}
            />

            <Input
              label="Price"
              type="number"
              value={local.price}
              onChange={(v: any) => setLocal({ ...local, price: Number(v) })}
            />

            <Input
              label="Quantity"
              type="number"
              value={local.quantity}
              onChange={(v: any) => setLocal({ ...local, quantity: Number(v) })}
            />

            <Textarea
              label="Description"
              value={local.description}
              onChange={(v: any) => setLocal({ ...local, description: v })}
            />

            <Textarea
              label="Details"
              value={local.details}
              onChange={(v: any) => setLocal({ ...local, details: v })}
            />

            <Input
              label="Likes"
              type="number"
              value={local.likes}
              onChange={(v: any) => setLocal({ ...local, likes: Number(v) })}
            />

            <div className="border-t pt-4 space-y-3">
              <p className="text-sm text-slate-500">Seller</p>

              <Input
                label="Name"
                value={local.seller.name}
                onChange={(v: any) =>
                  setLocal({ ...local, seller: { ...local.seller, name: v } })
                }
              />

              <Input
                label="Address"
                value={local.seller.address}
                onChange={(v: any) =>
                  setLocal({
                    ...local,
                    seller: { ...local.seller, address: v },
                  })
                }
              />

              <Input
                label="Contact"
                value={local.seller.contact}
                onChange={(v: any) =>
                  setLocal({
                    ...local,
                    seller: { ...local.seller, contact: v },
                  })
                }
              />
            </div>

            <div className="border-t pt-4 space-y-3">
              <p className="text-sm text-slate-500">Images</p>

              {/* Existing images */}
              <div className="grid grid-cols-3 gap-2">
                {local.images.map((img, i) => (
                  <div key={i} className="relative group">
                    <img
                      src={img}
                      className="h-20 w-full object-cover rounded-lg border"
                    />

                    <button
                      onClick={() =>
                        setLocal({
                          ...local,
                          images: local.images.filter((_, idx) => idx !== i),
                        })
                      }
                      className="
            absolute top-1 right-1
            bg-black/60 text-white text-xs
            rounded-full px-2 opacity-0 group-hover:opacity-100
          "
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Add new image */}
              <AddImage
                onAdd={(url: string) =>
                  setLocal({
                    ...local,
                    images: [...local.images, url],
                  })
                }
              />
            </div>

            <div className="flex gap-4 pt-6">
              <button
                onClick={save}
                className="flex-1 bg-emerald-700 text-white py-2 rounded-lg"
              >
                Save
              </button>

              <button
                onClick={() => setEdit(false)}
                className="flex-1 border py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoCard({ title, children }: any) {
  return (
    <div className="bg-white rounded-3xl p-6 space-y-2 shadow">
      <h3 className="font-medium text-slate-800 mb-2">{title}</h3>
      {children}
    </div>
  );
}

function Row({ label, value }: any) {
  return (
    <div className="flex justify-between text-sm text-slate-500">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }: any) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-slate-500">{label}</p>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border rounded-lg p-2 text-sm"
      />
    </div>
  );
}

function Textarea({ label, value, onChange }: any) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-slate-500">{label}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="w-full border rounded-lg p-2 text-sm"
      />
    </div>
  );
}

function AddImage({ onAdd }: any) {
  const [url, setUrl] = useState("");

  return (
    <div className="flex gap-2 pt-2">
      <input
        placeholder="Paste image URL..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="flex-1 border rounded-lg p-2 text-sm"
      />

      <button
        onClick={() => {
          if (!url) return;
          onAdd(url);
          setUrl("");
        }}
        className="bg-emerald-700 text-white px-4 rounded-lg text-sm"
      >
        Add
      </button>
    </div>
  );
}
