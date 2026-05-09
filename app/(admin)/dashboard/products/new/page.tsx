"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Check } from "lucide-react";


interface Option {
  id: string;
  name: string;
}

interface ColorOption extends Option {
  value: string;
}

interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  categoryId: string;
  colorId: string;
  sizeIds: string[];
}

export default function ProductForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imageKitFileId, setImageKitFileId] = useState<string>("");

  const [sizes, setSizes] = useState<Option[]>([]);
  const [colors, setColors] = useState<ColorOption[]>([]);
  const [categories, setCategories] = useState<Option[]>([]);

  const [formData, setFormData] = useState<CreateProductInput>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    imageUrl: "",
    categoryId: "",
    colorId: "",
    sizeIds: [],
  });

  useEffect(() => {
    fetchOptions();
  }, []);

  const fetchOptions = async () => {
    try {
      const res = await fetch("/api/product-options");
      const data = await res.json();
      setSizes(data.sizes || []);
      setColors(data.colors || []);
      setCategories(data.categories || []);
    } catch (error) {
      console.error("Failed to fetch options:", error);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    if (name === "price" || name === "stock") {
      setFormData((prev) => ({
        ...prev,
        [name]: value === "" ? 0 : parseFloat(value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validate all required fields
    if (!formData.name?.trim()) {
      setError("Product name is required");
      return;
    }
    if (!formData.description?.trim()) {
      setError("Description is required");
      return;
    }
    if (!formData.price || formData.price <= 0) {
      setError("Valid price is required");
      return;
    }
    if (!formData.categoryId) {
      setError("Category is required");
      return;
    }
    if (!formData.colorId) {
      setError("Color is required");
      return;
    }
    if (!formData.sizeIds || formData.sizeIds.length === 0) {
      setError("At least one size is required");
      return;
    }
    if (!uploadedFile) {
      setError("Product image is required");
      return;
    }

    setIsLoading(true);

    try {
      // Upload image to ImageKit
      const imageFormData = new FormData();
      imageFormData.append("file", uploadedFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: imageFormData,
      });

      if (!uploadRes.ok) throw new Error("Image upload failed");

      const uploadData = await uploadRes.json();
      const imageUrl = uploadData.url;
      const fileId = uploadData.fileId;
      setImageKitFileId(fileId);

      // Save product to database
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          imageUrl,
          imageKitFileId: fileId,
          price: parseFloat(formData.price.toString()),
          stock: parseInt(formData.stock.toString()),
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create product");
      }

      setSuccess(true);
      setFormData({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        imageUrl: "",
        categoryId: "",
        colorId: "",
        sizeIds: [],
      });
      setPreviewUrl("");
      setUploadedFile(null);
      setImageKitFileId("");

      setTimeout(() => {
        router.push("/dashboard/products");
      }, 1500);
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Product name, description, and category
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter product description"
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="category">Category *</Label>
                <select
                  id="category"
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-md text-sm"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>Set product price</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="price">Selling Price *</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">$</span>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    value={formData.price || ""}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Inventory */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory</CardTitle>
              <CardDescription>Manage stock levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input
                  id="stock"
                  name="stock"
                  type="number"
                  value={formData.stock || ""}
                  onChange={handleInputChange}
                  placeholder="0"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Color */}
          <Card>
            <CardHeader>
              <CardTitle>Color *</CardTitle>
              <CardDescription>Select a color</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <select
                name="colorId"
                value={formData.colorId}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border rounded-md text-sm"
              >
                <option value="">Select a color</option>
                {colors.map((color) => (
                  <option key={color.id} value={color.id}>
                    {color.name}
                  </option>
                ))}
              </select>
            </CardContent>
          </Card>

          {/* Sizes */}
          <Card>
            <CardHeader>
              <CardTitle>Sizes *</CardTitle>
              <CardDescription>
                Select available sizes for this product
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {sizes.map((size) => (
                  <div key={size.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`size-${size.id}`}
                      value={size.id}
                      checked={formData.sizeIds.includes(size.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData((prev) => ({
                            ...prev,
                            sizeIds: [...prev.sizeIds, size.id],
                          }));
                        } else {
                          setFormData((prev) => ({
                            ...prev,
                            sizeIds: prev.sizeIds.filter(
                              (id) => id !== size.id,
                            ),
                          }));
                        }
                      }}
                      className="cursor-pointer"
                    />
                    <Label
                      htmlFor={`size-${size.id}`}
                      className="cursor-pointer"
                    >
                      {size.name}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Image Upload */}
          <Card>
            <CardHeader>
              <CardTitle>Product Image</CardTitle>
              <CardDescription>Upload product image</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {previewUrl ? (
                <div className="relative overflow-hidden rounded-lg bg-muted">
                  <img
                    src={previewUrl}
                    alt="Product preview"
                    className="h-48 w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-border bg-muted/50">
                  <span className="text-sm text-muted-foreground">
                    No image
                  </span>
                </div>
              )}

              <div>
                <Label htmlFor="image" className="cursor-pointer">
                  <div className="flex items-center justify-center rounded-lg border border-dashed border-border p-4 hover:bg-muted/50 transition-colors">
                    <span className="text-sm font-medium">Choose Image</span>
                  </div>
                </Label>
                <input
                  id="image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              {previewUrl && (
                <div className="flex items-center gap-2 rounded-lg bg-green-50 p-2 dark:bg-green-950">
                  <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <span className="text-xs font-medium text-green-700 dark:text-green-300">
                    Image selected
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Alerts */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert
              variant="default"
              className="border-green-600 bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400"
            >
              <Check className="h-4 w-4" />
              <AlertDescription>Product created successfully!</AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full"
            size="lg"
          >
            {isLoading ? "Creating..." : "Create Product"}
          </Button>
        </div>
      </div>
    </form>
  );
}
