import { c as createLucideIcon, x as useAuth, r as reactExports, j as jsxRuntimeExports, U as User, B as Button, L as Link, P as Package, l as Badge } from "./index-CIMw5PEL.js";
import { A as AddressForm } from "./AddressForm-dvkgQBgi.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent, D as Dialog, d as DialogContent, e as DialogHeader, f as DialogTitle } from "./tabs-DPr-IbB2.js";
import { I as Input } from "./input-RG8-X8Gn.js";
import { L as Label } from "./index-4ZIdFjv3.js";
import { u as ue } from "./index-CfVHATOp.js";
import { M as MapPin } from "./map-pin-fOYxDG5_.js";
import { S as Shield } from "./shield-CF2vHv0i.js";
import { P as Plus } from "./plus-CiJUqzMt.js";
import { C as ChevronRight } from "./chevron-right-Boc752ly.js";
import { P as Pen, T as Trash2 } from "./trash-2-BsHWZZ1d.js";
import "./index-CVGoeDXr.js";
import "./check-Ij9chX_0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode);
const SAMPLE_ADDRESSES = [
  {
    id: "a1",
    fullName: "Priya Sharma",
    phone: "9876543210",
    line1: "14, Greenwood Society",
    line2: "Baner Road",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411045",
    isDefault: true
  },
  {
    id: "a2",
    fullName: "Priya Sharma",
    phone: "9876543210",
    line1: "Block B-301, Prestige Towers",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560001",
    isDefault: false
  }
];
function AddressCard({
  address,
  index,
  onEdit,
  onDelete,
  onSetDefault
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border p-4 transition-smooth ${address.isDefault ? "border-primary/40 bg-primary/5" : "border-border bg-card"}`,
      "data-ocid": `profile.address.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-muted-foreground shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-0.5 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: address.fullName }),
                address.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-[10px] px-1.5 py-0 bg-primary/10 text-primary border border-primary/20 font-body", children: "Default" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground leading-relaxed", children: [
                address.line1,
                address.line2 && `, ${address.line2}`,
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                address.city,
                ", ",
                address.state,
                " – ",
                address.pincode
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground mt-1", children: [
                "📞 +91 ",
                address.phone
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onEdit(address),
                className: "h-8 w-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-smooth",
                "aria-label": "Edit address",
                "data-ocid": "profile.address_edit_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3.5 w-3.5 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onDelete(address.id),
                className: "h-8 w-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 transition-smooth",
                "aria-label": "Delete address",
                "data-ocid": "profile.address_delete_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5 text-muted-foreground" })
              }
            )
          ] })
        ] }),
        !address.isDefault && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onSetDefault(address.id),
            className: "mt-2 text-xs font-body text-primary hover:underline underline-offset-2 transition-smooth",
            "data-ocid": "profile.set_default_button",
            children: "Set as default"
          }
        )
      ]
    }
  );
}
function ProfilePage() {
  const { isAuthenticated, login, logout, principalId, isInitializing } = useAuth();
  const [name, setName] = reactExports.useState("Priya Sharma");
  const [email, setEmail] = reactExports.useState("priya.sharma@gmail.com");
  const [phone, setPhone] = reactExports.useState("9876543210");
  const [addresses, setAddresses] = reactExports.useState(SAMPLE_ADDRESSES);
  const [showAddDialog, setShowAddDialog] = reactExports.useState(false);
  const [editingAddress, setEditingAddress] = reactExports.useState(null);
  const [notifications, setNotifications] = reactExports.useState({
    orderUpdates: true,
    offers: false,
    newsletter: true
  });
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-[70vh] flex flex-col items-center justify-center px-4",
        "data-ocid": "profile.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-8 w-8 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Sign in to your account" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-6 text-center max-w-xs", children: "Manage your addresses, view orders and wishlist." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: login,
              disabled: isInitializing,
              "data-ocid": "profile.login_button",
              children: "Sign In with Internet Identity"
            }
          )
        ]
      }
    );
  }
  const handleAddAddress = (data) => {
    const newAddr = {
      ...data,
      id: `a${Date.now()}`,
      isDefault: addresses.length === 0
    };
    setAddresses((prev) => [...prev, newAddr]);
    setShowAddDialog(false);
    ue.success("Address saved");
  };
  const handleEditAddress = (data) => {
    if (!editingAddress) return;
    setAddresses(
      (prev) => prev.map(
        (a) => a.id === editingAddress.id ? { ...data, id: a.id, isDefault: a.isDefault } : a
      )
    );
    setEditingAddress(null);
    ue.success("Address updated");
  };
  const handleDeleteAddress = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    ue.success("Address removed");
  };
  const handleSetDefault = (id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    ue.success("Default address updated");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen bg-background pb-16 lg:pb-0",
      "data-ocid": "profile.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-8 sm:py-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 bg-card rounded-xl border border-border p-5 shadow-subtle mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl text-primary", children: name.charAt(0) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg text-foreground truncate", children: name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground truncate", children: email }),
            principalId && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground/60 truncate mt-0.5", children: principalId })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5 shrink-0 text-muted-foreground hover:text-destructive hover:border-destructive/30",
              onClick: () => {
                logout();
                ue.success("Logged out successfully");
              },
              "data-ocid": "profile.logout_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Logout" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "personal", "data-ocid": "profile.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-6 w-full sm:w-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "personal",
                className: "gap-1.5",
                "data-ocid": "profile.personal_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Personal Info" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Info" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "addresses",
                className: "gap-1.5",
                "data-ocid": "profile.addresses_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Addresses" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "Address" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "settings",
                className: "gap-1.5",
                "data-ocid": "profile.settings_tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Settings" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden", children: "More" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "personal", "data-ocid": "profile.personal_panel", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-subtle p-6 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-base text-foreground", children: "Personal Information" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", className: "font-body text-sm", children: "Full Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "name",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    "data-ocid": "profile.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", className: "font-body text-sm", children: "Phone Number" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm shrink-0", children: "+91" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "phone",
                      value: phone,
                      onChange: (e) => setPhone(e.target.value),
                      className: "rounded-l-none",
                      maxLength: 10,
                      "data-ocid": "profile.phone_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", className: "font-body text-sm", children: "Email Address" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "email",
                    type: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    "data-ocid": "profile.email_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => ue.success("Profile updated successfully"),
                "data-ocid": "profile.save_button",
                children: "Save Changes"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "addresses", "data-ocid": "profile.addresses_panel", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
                  addresses.length,
                  " saved",
                  " ",
                  addresses.length === 1 ? "address" : "addresses"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "gap-1.5",
                    onClick: () => setShowAddDialog(true),
                    "data-ocid": "profile.add_address_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                      "Add New"
                    ]
                  }
                )
              ] }),
              addresses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card rounded-xl border border-border text-center py-10",
                  "data-ocid": "profile.addresses_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-8 w-8 text-muted-foreground/30 mx-auto mb-3" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground", children: "No saved addresses yet" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "profile.addresses_list", children: addresses.map((addr, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                AddressCard,
                {
                  address: addr,
                  index: i,
                  onEdit: (a) => setEditingAddress(a),
                  onDelete: handleDeleteAddress,
                  onSetDefault: handleSetDefault
                },
                addr.id
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showAddDialog, onOpenChange: setShowAddDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              DialogContent,
              {
                className: "max-w-lg",
                "data-ocid": "profile.add_address_dialog",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add New Address" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AddressForm,
                    {
                      onSubmit: handleAddAddress,
                      onCancel: () => setShowAddDialog(false),
                      submitLabel: "Save Address"
                    }
                  )
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Dialog,
              {
                open: !!editingAddress,
                onOpenChange: (open) => {
                  if (!open) setEditingAddress(null);
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  DialogContent,
                  {
                    className: "max-w-lg",
                    "data-ocid": "profile.edit_address_dialog",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Edit Address" }) }),
                      editingAddress && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AddressForm,
                        {
                          defaultValues: {
                            fullName: editingAddress.fullName,
                            phone: editingAddress.phone,
                            line1: editingAddress.line1,
                            line2: editingAddress.line2,
                            city: editingAddress.city,
                            state: editingAddress.state,
                            pincode: editingAddress.pincode
                          },
                          onSubmit: handleEditAddress,
                          onCancel: () => setEditingAddress(null),
                          submitLabel: "Update Address"
                        }
                      )
                    ]
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "settings", "data-ocid": "profile.settings_panel", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-subtle mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Notifications" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: [
                {
                  key: "orderUpdates",
                  label: "Order Updates",
                  desc: "Shipping and delivery alerts"
                },
                {
                  key: "offers",
                  label: "Exclusive Offers",
                  desc: "Deals, discounts and flash sales"
                },
                {
                  key: "newsletter",
                  label: "Newsletter",
                  desc: "Design inspiration and arrivals"
                }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-5 py-4",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-foreground font-semibold", children: item.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground", children: item.desc })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        role: "switch",
                        "aria-checked": notifications[item.key],
                        onClick: () => setNotifications((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key]
                        })),
                        className: `relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
                        ${notifications[item.key] ? "bg-primary" : "bg-input"}`,
                        "data-ocid": `profile.${item.key}_toggle`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `pointer-events-none block h-4 w-4 rounded-full bg-card shadow-sm ring-0 transition-smooth
                          ${notifications[item.key] ? "translate-x-4" : "translate-x-0"}`
                          }
                        )
                      }
                    )
                  ]
                },
                item.key
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-subtle mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/orders",
                  className: "flex items-center justify-between px-5 py-4 hover:bg-secondary/50 transition-smooth border-b border-border",
                  "data-ocid": "profile.view_orders_link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-foreground", children: "My Orders" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
                  ]
                }
              ),
              [
                { label: "Privacy Policy" },
                { label: "Terms & Conditions" },
                { label: "Help & Support" }
              ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: `w-full flex items-center justify-between px-5 py-4 hover:bg-secondary/50 transition-smooth text-left ${i < 2 ? "border-b border-border" : ""}`,
                  "data-ocid": `profile.settings_link.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-foreground", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
                  ]
                },
                item.label
              ))
            ] })
          ] })
        ] })
      ] })
    }
  );
}
export {
  ProfilePage as default
};
