export const updateInventory = async (
  productId: number,
  size: string,
  action: "ADD" | "REMOVE",
  quantity: number,
  note: string
): Promise<string> => {
  const response = await fetch(`/api/inventory/update`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, size, action, quantity, note }),
  });

  if (!response.ok) throw new Error("Failed to update inventory");
  return response.text();
};