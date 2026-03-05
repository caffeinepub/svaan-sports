import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  ImagePlus,
  Loader2,
  Package,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../../backend.d";
import {
  useAddProduct,
  useAddProductImage,
  useDeleteImage,
  useDeleteProduct,
  useGetAllActiveProducts,
  useGetImagesByProduct,
  useUpdateProduct,
} from "../../hooks/useQueries";
import { ExternalBlob } from "../../utils/ExternalBlob";

interface ProductForm {
  name: string;
  category: string;
  description: string;
  origin: string;
  destination: string;
  price: string;
}

const emptyForm: ProductForm = {
  name: "",
  category: "",
  description: "",
  origin: "",
  destination: "",
  price: "",
};

function ImageManager({ product }: { product: Product }) {
  const { data: images = [], isLoading } = useGetImagesByProduct(product.id);
  const { mutate: addImage, isPending: uploading } = useAddProductImage();
  const { mutate: deleteImage } = useDeleteImage();
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const bytes = new Uint8Array(await file.arrayBuffer());
    const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
      setUploadProgress(pct),
    );

    const blobId = await blob.getBytes();
    addImage(
      { productId: product.id, blobId, fileName: file.name },
      {
        onSuccess: () => {
          toast.success("Image uploaded");
          setUploadProgress(0);
        },
        onError: () => {
          toast.error("Upload failed");
          setUploadProgress(0);
        },
      },
    );
  };

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-foreground">
          Product Images
        </span>
        <label
          data-ocid="admin.product.upload_button"
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
        >
          <ImagePlus size={14} />
          {uploading ? `Uploading ${uploadProgress}%` : "Add Image"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {isLoading ? (
        <div className="flex gap-2">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="w-16 h-16 rounded-lg" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <p className="text-xs text-muted-foreground">No images yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {images.map((img) => {
            const blob = ExternalBlob.fromBytes(img.blobId);
            return (
              <div key={img.id.toString()} className="relative group">
                <img
                  src={blob.getDirectURL()}
                  alt={img.fileName}
                  className="w-16 h-16 object-cover rounded-lg border border-border"
                />
                <button
                  type="button"
                  onClick={() =>
                    deleteImage(img.id, {
                      onSuccess: () => toast.success("Image deleted"),
                    })
                  }
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-destructive text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[10px]"
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AdminProductsTab() {
  const { data: products = [], isLoading } = useGetAllActiveProducts();
  const { mutate: addProduct, isPending: adding } = useAddProduct();
  const { mutate: updateProduct, isPending: updating } = useUpdateProduct();
  const { mutate: deleteProduct, isPending: deleting } = useDeleteProduct();

  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [imagesProduct, setImagesProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);

  const openAdd = () => {
    setEditProduct(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setForm({
      name: p.name,
      category: p.category,
      description: p.description,
      origin: p.origin,
      destination: p.destination,
      price: p.price.toString(),
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      category: form.category,
      description: form.description,
      origin: form.origin,
      destination: form.destination,
      price: Number.parseFloat(form.price),
    };

    if (editProduct) {
      updateProduct(
        { id: editProduct.id, ...payload },
        {
          onSuccess: () => {
            toast.success("Product updated");
            setModalOpen(false);
          },
          onError: () => toast.error("Failed to update product"),
        },
      );
    } else {
      addProduct(payload, {
        onSuccess: () => {
          toast.success("Product added");
          setModalOpen(false);
        },
        onError: () => toast.error("Failed to add product"),
      });
    }
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Product deleted");
        setDeleteTarget(null);
      },
      onError: () => toast.error("Failed to delete product"),
    });
  };

  const update =
    (field: keyof ProductForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-heading text-xl font-bold text-foreground">
            Products
          </h2>
          <p className="text-muted-foreground text-sm">
            {products.length} active product{products.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          data-ocid="admin.add_product_button"
          onClick={openAdd}
          className="bg-navy-900 hover:bg-navy-800 text-white gap-1.5"
        >
          <Plus size={15} />
          Add Product
        </Button>
      </div>

      {/* Table */}
      <div className="border border-border rounded-xl overflow-hidden bg-card">
        {isLoading ? (
          <div className="p-6 flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div
            data-ocid="products.empty_state"
            className="flex flex-col items-center justify-center py-16 gap-3 text-muted-foreground"
          >
            <Package size={36} className="opacity-30" />
            <p className="text-sm">No products yet. Add your first product.</p>
            <Button
              size="sm"
              variant="outline"
              onClick={openAdd}
              className="mt-1"
            >
              Add Product
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Product</TableHead>
                <TableHead className="font-semibold">Category</TableHead>
                <TableHead className="font-semibold">Route</TableHead>
                <TableHead className="font-semibold text-right">
                  Price
                </TableHead>
                <TableHead className="font-semibold text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, i) => (
                <TableRow
                  key={product.id.toString()}
                  data-ocid={`admin.product.row.${i + 1}`}
                  className="hover:bg-muted/30"
                >
                  <TableCell>
                    <div className="font-medium text-sm">{product.name}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1 max-w-xs">
                      {product.description}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {product.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      {product.origin}
                      <ArrowRight size={10} />
                      {product.destination}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    ${product.price.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        data-ocid={`admin.product.edit_button.${i + 1}`}
                        size="sm"
                        variant="ghost"
                        onClick={() => openEdit(product)}
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                      >
                        <Pencil size={13} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setImagesProduct(product)}
                        className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                        title="Manage images"
                      >
                        <ImagePlus size={13} />
                      </Button>
                      <Button
                        data-ocid={`admin.product.delete_button.${i + 1}`}
                        size="sm"
                        variant="ghost"
                        onClick={() => setDeleteTarget(product)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 size={13} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg">
              {editProduct ? "Edit Product" : "Add New Product"}
            </DialogTitle>
            <DialogDescription>
              {editProduct
                ? "Update product details below."
                : "Fill in the details for the new product."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Name *
                </Label>
                <Input
                  data-ocid="admin.product_form.name_input"
                  placeholder="Product name"
                  value={form.name}
                  onChange={update("name")}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Category *
                </Label>
                <Input
                  placeholder="e.g. Team Sports"
                  value={form.category}
                  onChange={update("category")}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Description *
              </Label>
              <Textarea
                placeholder="Product description…"
                value={form.description}
                onChange={update("description")}
                required
                rows={3}
                className="resize-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Origin *
                </Label>
                <Input
                  placeholder="Country"
                  value={form.origin}
                  onChange={update("origin")}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Destination *
                </Label>
                <Input
                  placeholder="Country"
                  value={form.destination}
                  onChange={update("destination")}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Price (USD) *
                </Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.price}
                  onChange={update("price")}
                  required
                />
              </div>
            </div>

            {/* Image manager for edit mode */}
            {editProduct && <ImageManager product={editProduct} />}

            <DialogFooter className="mt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalOpen(false)}
                data-ocid="admin.product_form.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                data-ocid="admin.product_form.submit_button"
                disabled={adding || updating}
                className="bg-navy-900 hover:bg-navy-800 text-white"
              >
                {adding || updating ? (
                  <>
                    <Loader2 size={14} className="mr-1.5 animate-spin" />
                    Saving…
                  </>
                ) : editProduct ? (
                  "Save Changes"
                ) : (
                  "Add Product"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Image Management Dialog */}
      <Dialog
        open={!!imagesProduct}
        onOpenChange={() => setImagesProduct(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">
              Images — {imagesProduct?.name}
            </DialogTitle>
            <DialogDescription>
              Upload and manage images for this product.
            </DialogDescription>
          </DialogHeader>
          {imagesProduct && <ImageManager product={imagesProduct} />}
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <strong>{deleteTarget?.name}</strong>
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="admin.product.delete_cancel_button"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="admin.product.delete_confirm_button"
              onClick={confirmDelete}
              disabled={deleting}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              {deleting ? (
                <Loader2 size={14} className="animate-spin mr-1.5" />
              ) : null}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
