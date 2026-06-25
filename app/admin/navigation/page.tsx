"use client";

import { useRef, useState } from "react";
import { useDrag, useDrop } from "react-dnd";
import { Plus, Trash2, GripVertical, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { DndProviderWrapper } from "@/components/admin/DndProviderWrapper";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useAdminData } from "@/hooks/use-admin-data";
import { generateId } from "@/lib/utils";
import type { NavItem, MenuData } from "@/types";

const ITEM_TYPE = "NAV_ITEM";

function NavItemRow({
  item,
  index,
  depth,
  moveItem,
  onUpdate,
  onDelete,
  onAddChild,
}: {
  item: NavItem;
  index: number;
  depth: number;
  moveItem: (from: number, to: number, parentId?: string) => void;
  onUpdate: (id: string, updates: Partial<NavItem>) => void;
  onDelete: (id: string) => void;
  onAddChild: (parentId: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(true);

  const [, drop] = useDrop({
    accept: ITEM_TYPE,
    hover(dragged: { index: number }) {
      if (dragged.index !== index) {
        moveItem(dragged.index, index);
        dragged.index = index;
      }
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: ITEM_TYPE,
    item: { index },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  });

  drag(drop(ref));

  const hasChildren = item.children && item.children.length > 0;

  return (
    <div ref={ref} className={isDragging ? "opacity-50" : ""}>
      <Card className="mb-2">
        <CardContent className="flex items-center gap-2 p-3" style={{ marginLeft: depth * 24 }}>
          <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab shrink-0" />
          {hasChildren && (
            <button type="button" onClick={() => setExpanded(!expanded)} className="shrink-0">
              {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          )}
          <Input
            value={item.label}
            onChange={(e) => onUpdate(item.id, { label: e.target.value })}
            className="flex-1"
            placeholder="Label"
          />
          <Input
            value={item.href}
            onChange={(e) => onUpdate(item.id, { href: e.target.value })}
            className="flex-1"
            placeholder="URL"
          />
          <Switch checked={item.visible} onCheckedChange={(c) => onUpdate(item.id, { visible: c })} />
          <Button variant="ghost" size="icon" onClick={() => onAddChild(item.id)}>
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => onDelete(item.id)}>
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </CardContent>
      </Card>
      {expanded && hasChildren && item.children!.map((child, i) => (
        <NavItemRow
          key={child.id}
          item={child}
          index={i}
          depth={depth + 1}
          moveItem={moveItem}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onAddChild={onAddChild}
        />
      ))}
    </div>
  );
}

function NavigationEditor() {
  const { data, loading, saving, save, setData } = useAdminData<MenuData>("navigation");
  const [activeMenu, setActiveMenu] = useState<"header" | "footer">("header");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  if (loading || !data) return <div>Loading...</div>;

  const items = data[activeMenu];

  const updateInTree = (navItems: NavItem[], id: string, updates: Partial<NavItem>): NavItem[] => {
    return navItems.map((item) => {
      if (item.id === id) return { ...item, ...updates };
      if (item.children) return { ...item, children: updateInTree(item.children, id, updates) };
      return item;
    });
  };

  const deleteFromTree = (navItems: NavItem[], id: string): NavItem[] => {
    return navItems
      .filter((item) => item.id !== id)
      .map((item) => ({
        ...item,
        children: item.children ? deleteFromTree(item.children, id) : undefined,
      }));
  };

  const addChildToTree = (navItems: NavItem[], parentId: string): NavItem[] => {
    return navItems.map((item) => {
      if (item.id === parentId) {
        const newChild: NavItem = {
          id: generateId(),
          label: "New Item",
          href: "/",
          order: (item.children?.length ?? 0),
          visible: true,
        };
        return { ...item, children: [...(item.children ?? []), newChild] };
      }
      if (item.children) return { ...item, children: addChildToTree(item.children, parentId) };
      return item;
    });
  };

  const handleUpdate = (id: string, updates: Partial<NavItem>) => {
    setData({ ...data, [activeMenu]: updateInTree(items, id, updates) });
  };

  const handleDelete = (id: string) => {
    setData({ ...data, [activeMenu]: deleteFromTree(items, id) });
    setDeleteId(null);
  };

  const handleAddChild = (parentId: string) => {
    setData({ ...data, [activeMenu]: addChildToTree(items, parentId) });
  };

  const addItem = () => {
    const newItem: NavItem = {
      id: generateId(),
      label: "New Item",
      href: "/",
      order: items.length,
      visible: true,
    };
    setData({ ...data, [activeMenu]: [...items, newItem] });
  };

  const moveItem = (from: number, to: number) => {
    const updated = [...items];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    setData({ ...data, [activeMenu]: updated.map((item, i) => ({ ...item, order: i })) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Navigation</h1>
          <p className="text-muted-foreground">Drag to reorder menu items</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <div className="flex gap-2">
        <Button variant={activeMenu === "header" ? "default" : "outline"} onClick={() => setActiveMenu("header")}>
          Header Menu
        </Button>
        <Button variant={activeMenu === "footer" ? "default" : "outline"} onClick={() => setActiveMenu("footer")}>
          Footer Menu
        </Button>
      </div>

      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <Label>Label</Label>
        <Label>URL</Label>
        <Label>Visible</Label>
      </div>

      {items.map((item, index) => (
        <NavItemRow
          key={item.id}
          item={item}
          index={index}
          depth={0}
          moveItem={moveItem}
          onUpdate={handleUpdate}
          onDelete={(id) => setDeleteId(id)}
          onAddChild={handleAddChild}
        />
      ))}

      <Button onClick={addItem} variant="outline">
        <Plus className="h-4 w-4 mr-2" />Add Menu Item
      </Button>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={() => deleteId && handleDelete(deleteId)}
      />
    </div>
  );
}

export default function NavigationPage() {
  return (
    <DndProviderWrapper>
      <NavigationEditor />
    </DndProviderWrapper>
  );
}
