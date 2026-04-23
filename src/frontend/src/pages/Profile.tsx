import AddressForm from "@/components/AddressForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import type { Address } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Bell,
  ChevronRight,
  Edit2,
  LogOut,
  MapPin,
  Package,
  Plus,
  Shield,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SAMPLE_ADDRESSES: Address[] = [
  {
    id: "a1",
    fullName: "Priya Sharma",
    phone: "9876543210",
    line1: "14, Greenwood Society",
    line2: "Baner Road",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411045",
    isDefault: true,
  },
  {
    id: "a2",
    fullName: "Priya Sharma",
    phone: "9876543210",
    line1: "Block B-301, Prestige Towers",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560001",
    isDefault: false,
  },
];

type AddressFormData = Omit<Address, "id" | "isDefault">;

function AddressCard({
  address,
  index,
  onEdit,
  onDelete,
  onSetDefault,
}: {
  address: Address;
  index: number;
  onEdit: (a: Address) => void;
  onDelete: (id: string) => void;
  onSetDefault: (id: string) => void;
}) {
  return (
    <div
      className={`rounded-xl border p-4 transition-smooth ${
        address.isDefault
          ? "border-primary/40 bg-primary/5"
          : "border-border bg-card"
      }`}
      data-ocid={`profile.address.${index + 1}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <p className="font-display font-semibold text-sm text-foreground">
                {address.fullName}
              </p>
              {address.isDefault && (
                <Badge className="text-[10px] px-1.5 py-0 bg-primary/10 text-primary border border-primary/20 font-body">
                  Default
                </Badge>
              )}
            </div>
            <p className="text-xs font-body text-muted-foreground leading-relaxed">
              {address.line1}
              {address.line2 && `, ${address.line2}`}
              <br />
              {address.city}, {address.state} – {address.pincode}
            </p>
            <p className="text-xs font-body text-muted-foreground mt-1">
              📞 +91 {address.phone}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(address)}
            className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-smooth"
            aria-label="Edit address"
            data-ocid="profile.address_edit_button"
          >
            <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(address.id)}
            className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 transition-smooth"
            aria-label="Delete address"
            data-ocid="profile.address_delete_button"
          >
            <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>
      </div>
      {!address.isDefault && (
        <button
          type="button"
          onClick={() => onSetDefault(address.id)}
          className="mt-2 text-xs font-body text-primary hover:underline underline-offset-2 transition-smooth"
          data-ocid="profile.set_default_button"
        >
          Set as default
        </button>
      )}
    </div>
  );
}

export default function ProfilePage() {
  const { isAuthenticated, login, logout, principalId, isInitializing } =
    useAuth();

  const [name, setName] = useState("Priya Sharma");
  const [email, setEmail] = useState("priya.sharma@gmail.com");
  const [phone, setPhone] = useState("9876543210");

  const [addresses, setAddresses] = useState<Address[]>(SAMPLE_ADDRESSES);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    offers: false,
    newsletter: true,
  });

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-[70vh] flex flex-col items-center justify-center px-4"
        data-ocid="profile.page"
      >
        <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
          <User className="h-8 w-8 text-primary" />
        </div>
        <h2 className="font-display font-bold text-xl text-foreground mb-2">
          Sign in to your account
        </h2>
        <p className="font-body text-sm text-muted-foreground mb-6 text-center max-w-xs">
          Manage your addresses, view orders and wishlist.
        </p>
        <Button
          onClick={login}
          disabled={isInitializing}
          data-ocid="profile.login_button"
        >
          Sign In with Internet Identity
        </Button>
      </div>
    );
  }

  const handleAddAddress = (data: AddressFormData) => {
    const newAddr: Address = {
      ...data,
      id: `a${Date.now()}`,
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, newAddr]);
    setShowAddDialog(false);
    toast.success("Address saved");
  };

  const handleEditAddress = (data: AddressFormData) => {
    if (!editingAddress) return;
    setAddresses((prev) =>
      prev.map((a) =>
        a.id === editingAddress.id
          ? { ...data, id: a.id, isDefault: a.isDefault }
          : a,
      ),
    );
    setEditingAddress(null);
    toast.success("Address updated");
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    toast.success("Address removed");
  };

  const handleSetDefault = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    toast.success("Default address updated");
  };

  return (
    <div
      className="min-h-screen bg-background pb-16 lg:pb-0"
      data-ocid="profile.page"
    >
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        {/* User hero card */}
        <div className="flex items-center gap-4 bg-card rounded-xl border border-border p-5 shadow-subtle mb-6">
          <div className="h-14 w-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center shrink-0">
            <span className="font-display font-bold text-xl text-primary">
              {name.charAt(0)}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-display font-bold text-lg text-foreground truncate">
              {name}
            </h1>
            <p className="text-sm font-body text-muted-foreground truncate">
              {email}
            </p>
            {principalId && (
              <p className="font-mono text-[10px] text-muted-foreground/60 truncate mt-0.5">
                {principalId}
              </p>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 shrink-0 text-muted-foreground hover:text-destructive hover:border-destructive/30"
            onClick={() => {
              logout();
              toast.success("Logged out successfully");
            }}
            data-ocid="profile.logout_button"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>

        <Tabs defaultValue="personal" data-ocid="profile.tabs">
          <TabsList className="mb-6 w-full sm:w-auto">
            <TabsTrigger
              value="personal"
              className="gap-1.5"
              data-ocid="profile.personal_tab"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Personal Info</span>
              <span className="sm:hidden">Info</span>
            </TabsTrigger>
            <TabsTrigger
              value="addresses"
              className="gap-1.5"
              data-ocid="profile.addresses_tab"
            >
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">Addresses</span>
              <span className="sm:hidden">Address</span>
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="gap-1.5"
              data-ocid="profile.settings_tab"
            >
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Settings</span>
              <span className="sm:hidden">More</span>
            </TabsTrigger>
          </TabsList>

          {/* Personal Info */}
          <TabsContent value="personal" data-ocid="profile.personal_panel">
            <div className="bg-card rounded-xl border border-border shadow-subtle p-6 space-y-5">
              <h2 className="font-display font-semibold text-base text-foreground">
                Personal Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="font-body text-sm">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-ocid="profile.name_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="font-body text-sm">
                    Phone Number
                  </Label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm shrink-0">
                      +91
                    </span>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-l-none"
                      maxLength={10}
                      data-ocid="profile.phone_input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="email" className="font-body text-sm">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-ocid="profile.email_input"
                  />
                </div>
              </div>
              <Button
                onClick={() => toast.success("Profile updated successfully")}
                data-ocid="profile.save_button"
              >
                Save Changes
              </Button>
            </div>
          </TabsContent>

          {/* Addresses */}
          <TabsContent value="addresses" data-ocid="profile.addresses_panel">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-body text-sm text-muted-foreground">
                  {addresses.length} saved{" "}
                  {addresses.length === 1 ? "address" : "addresses"}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => setShowAddDialog(true)}
                  data-ocid="profile.add_address_button"
                >
                  <Plus className="h-4 w-4" />
                  Add New
                </Button>
              </div>

              {addresses.length === 0 ? (
                <div
                  className="bg-card rounded-xl border border-border text-center py-10"
                  data-ocid="profile.addresses_empty_state"
                >
                  <MapPin className="h-8 w-8 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="font-body text-sm text-muted-foreground">
                    No saved addresses yet
                  </p>
                </div>
              ) : (
                <div className="space-y-3" data-ocid="profile.addresses_list">
                  {addresses.map((addr, i) => (
                    <AddressCard
                      key={addr.id}
                      address={addr}
                      index={i}
                      onEdit={(a) => setEditingAddress(a)}
                      onDelete={handleDeleteAddress}
                      onSetDefault={handleSetDefault}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Add address dialog */}
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogContent
                className="max-w-lg"
                data-ocid="profile.add_address_dialog"
              >
                <DialogHeader>
                  <DialogTitle className="font-display">
                    Add New Address
                  </DialogTitle>
                </DialogHeader>
                <AddressForm
                  onSubmit={handleAddAddress}
                  onCancel={() => setShowAddDialog(false)}
                  submitLabel="Save Address"
                />
              </DialogContent>
            </Dialog>

            {/* Edit address dialog */}
            <Dialog
              open={!!editingAddress}
              onOpenChange={(open) => {
                if (!open) setEditingAddress(null);
              }}
            >
              <DialogContent
                className="max-w-lg"
                data-ocid="profile.edit_address_dialog"
              >
                <DialogHeader>
                  <DialogTitle className="font-display">
                    Edit Address
                  </DialogTitle>
                </DialogHeader>
                {editingAddress && (
                  <AddressForm
                    defaultValues={{
                      fullName: editingAddress.fullName,
                      phone: editingAddress.phone,
                      line1: editingAddress.line1,
                      line2: editingAddress.line2,
                      city: editingAddress.city,
                      state: editingAddress.state,
                      pincode: editingAddress.pincode,
                    }}
                    onSubmit={handleEditAddress}
                    onCancel={() => setEditingAddress(null)}
                    submitLabel="Update Address"
                  />
                )}
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" data-ocid="profile.settings_panel">
            {/* Notifications */}
            <div className="bg-card rounded-xl border border-border shadow-subtle mb-4">
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <Bell className="h-4 w-4 text-muted-foreground" />
                <h2 className="font-display font-semibold text-sm text-foreground">
                  Notifications
                </h2>
              </div>
              <div className="divide-y divide-border">
                {(
                  [
                    {
                      key: "orderUpdates" as const,
                      label: "Order Updates",
                      desc: "Shipping and delivery alerts",
                    },
                    {
                      key: "offers" as const,
                      label: "Exclusive Offers",
                      desc: "Deals, discounts and flash sales",
                    },
                    {
                      key: "newsletter" as const,
                      label: "Newsletter",
                      desc: "Design inspiration and arrivals",
                    },
                  ] as const
                ).map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between px-5 py-4"
                  >
                    <div>
                      <p className="font-body text-sm text-foreground font-semibold">
                        {item.label}
                      </p>
                      <p className="text-xs font-body text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={notifications[item.key]}
                      onClick={() =>
                        setNotifications((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key],
                        }))
                      }
                      className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
                        ${notifications[item.key] ? "bg-primary" : "bg-input"}`}
                      data-ocid={`profile.${item.key}_toggle`}
                    >
                      <span
                        className={`pointer-events-none block h-4 w-4 rounded-full bg-card shadow-sm ring-0 transition-smooth
                          ${notifications[item.key] ? "translate-x-4" : "translate-x-0"}`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-card rounded-xl border border-border shadow-subtle mb-4">
              <Link
                to="/orders"
                className="flex items-center justify-between px-5 py-4 hover:bg-secondary/50 transition-smooth border-b border-border"
                data-ocid="profile.view_orders_link"
              >
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="font-body text-sm text-foreground">
                    My Orders
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              {[
                { label: "Privacy Policy" },
                { label: "Terms & Conditions" },
                { label: "Help & Support" },
              ].map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  className={`w-full flex items-center justify-between px-5 py-4 hover:bg-secondary/50 transition-smooth text-left ${i < 2 ? "border-b border-border" : ""}`}
                  data-ocid={`profile.settings_link.${i + 1}`}
                >
                  <span className="font-body text-sm text-foreground">
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
