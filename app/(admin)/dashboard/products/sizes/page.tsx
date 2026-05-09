'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Edit, Trash2, Plus } from 'lucide-react';

interface Size {
  id: string;
  name: string;
  createdAt: string;
}

const mockSizes: Size[] = [
  { id: '1', name: 'XS', createdAt: '2024-01-15' },
  { id: '2', name: 'S', createdAt: '2024-01-20' },
  { id: '3', name: 'M', createdAt: '2024-02-01' },
  { id: '4', name: 'L', createdAt: '2024-02-10' },
  { id: '5', name: 'XL', createdAt: '2024-02-15' },
  { id: '6', name: 'XXL', createdAt: '2024-02-20' },
];

export default function SizesPage() {
  const [sizes, setSizes] = useState<Size[]>(mockSizes);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingId) {
      setSizes(
        sizes.map((size) =>
          size.id === editingId ? { ...size, name: formData.name } : size
        )
      );
      setEditingId(null);
    } else {
      setSizes([
        ...sizes,
        {
          id: Date.now().toString(),
          name: formData.name,
          createdAt: new Date().toISOString().split('T')[0],
        },
      ]);
    }

    setFormData({ name: '' });
    setIsOpen(false);
  };

  const handleEdit = (size: Size) => {
    setEditingId(size.id);
    setFormData({ name: size.name });
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this size?')) {
      setSizes(sizes.filter((size) => size.id !== id));
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setEditingId(null);
      setFormData({ name: '' });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Sizes</CardTitle>
          </div>
          <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Size
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingId ? 'Edit Size' : 'Add New Size'}
                </DialogTitle>
                <DialogDescription>
                  {editingId
                    ? 'Update the size name'
                    : 'Create a new product size'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Size Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ name: e.target.value })
                    }
                    placeholder="Enter size name (e.g., M, L, XL)"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  {editingId ? 'Update Size' : 'Add Size'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sizes.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                      No sizes found
                    </TableCell>
                  </TableRow>
                ) : (
                  sizes.map((size) => (
                    <TableRow key={size.id}>
                      <TableCell className="font-medium">{size.name}</TableCell>
                      <TableCell>{size.createdAt}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEdit(size)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDelete(size.id)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
