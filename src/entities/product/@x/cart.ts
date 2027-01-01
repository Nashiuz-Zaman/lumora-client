// @x surface for the cart entity.
// Populated cart items reference product and variant shapes, while the two
// entities have independent lifecycles; merging them would couple unrelated changes.
export type { IProduct, IVariant } from "../model/types";
