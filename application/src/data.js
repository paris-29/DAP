export const student = {
  name: "Aarav",
  balance: 1240,
  available: 640,
  locked: 600,
  streak: 12,
  trustScore: 86,
  allowance: 300,
};

export const vaults = [
  {
    id: "phone",
    name: "New Phone",
    icon: "phone",
    saved: 2450,
    target: 8000,
    status: "Locked until 12 Aug",
    accent: "green",
    badge: "+31%",
  },
  {
    id: "trip",
    name: "Goa Trip",
    icon: "plane",
    saved: 900,
    target: 3500,
    status: "Unlocks in 24 days",
    accent: "blue",
    badge: "26%",
  },
  {
    id: "mouse",
    name: "Gaming Mouse",
    icon: "mouse",
    saved: 700,
    target: 1200,
    status: "Unlocked soon",
    accent: "green",
    badge: "+58%",
  },
];

export const quickActions = [
  { id: "add", label: "Add Money", icon: "plus", featured: true },
  { id: "save", label: "Save", icon: "piggy" },
  { id: "split", label: "Split", icon: "split" },
  { id: "pay", label: "Pay", icon: "send" },
];

export const transactions = [
  { id: 1, title: "Saved to New Phone", meta: "Today, 2:40 PM", amount: -50 },
  { id: 2, title: "Split snacks with Rohan", meta: "Yesterday", amount: -120 },
  { id: 3, title: "Parent added allowance", meta: "10 Aug", amount: 300 },
];

export const friends = [
  { id: "new", name: "New", initials: "+" },
  { id: "rohan", name: "Rohan", initials: "RH" },
  { id: "diya", name: "Diya", initials: "DY" },
  { id: "kabir", name: "Kabir", initials: "KB" },
];

export const splitMembers = [
  { name: "Rohan", amount: 140 },
  { name: "Diya", amount: 140 },
  { name: "Kabir", amount: 140 },
];

export const challenges = [
  {
    title: "No impulse spend",
    reward: "2% vault boost",
    progress: 70,
  },
  {
    title: "Save Rs 50 daily",
    reward: "Unlock Adam badge",
    progress: 45,
  },
];
