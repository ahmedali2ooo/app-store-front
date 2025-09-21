export const navigationLinks = [
  {
    href: "/library",
    label: "Library",
  },

  {
    img: "/icons/user.svg",
    selectedImg: "/icons/user-fill.svg",
    href: "/my-profile",
    label: "My Profile",
  },
];

export const adminSideBarLinks = [
  {
    img: "/icons/home.svg",
    route: "/",
    text: "Home",
  },
  {
    img: "/icons/admin/home.svg",
    route: "/admin",
    text: "Dashboard",
  },
  {
    img: "/icons/admin/users.svg",
    route: "/admin/users",
    text: "All Users",
  },
  {
    img: "/icons/admin/book.svg",
    route: "/admin/product/all",
    text: "All Products",
  },
  {
    img: "/icons/admin/bookmark.svg",
    route: "/admin/orders",
    text: "Orders Request",
  },
  {
    img: "/icons/admin/user.svg",
    route: "/admin/categories",
    text: "Categories",
  },
  {
    img: "/icons/admin/user.svg",
    route: "/admin/profile",
    text: "Profile",
  },
];

export const ProductsLink = [
  {
    route: "/admin/product/all",
    text: "All",
  },
  {
    route: "/admin/product/top-Selling",
    text: "Top Selling",
  },
  {
    route: "/admin/product/low-selling",
    text: "Low selling",
  },
  {
    route: "/admin/product/top-rated",
    text: "Top Rated",
  },
  {
    route: "/admin/product/high-price",
    text: "High Price",
  },
  {
    route: "/admin/product/low-price",
    text: "Low Price",
  },
];

export const FIELD_NAMES = {
  fullName: "Full name",
  email: "Email",
  password: "Password",
};

export const UPDATE_FIELD_NAMES = {
  fullName: "Full name",
  email: "Email",
  password: "Password",
  profileImage: "Upload your personal Image",
};
export const CONTACT_NAMES = {
  fullName: "Full name",
  email: "Email",
  phoneNo: "phoneNo",
  message: "message",
};

export const ADDRESS_FIELD_NAMES = {
  state: "State",
  street: "Street",
  description: "Description",
};

export const PRODUCT_FIELD_NAMES = {
  productImages: "product Images",
  productName: "Product Name",
  category: "category",
  subCategory: "sub Category",
  description: "Description",
  price: "Price",
  discount: "Discount",
  color: "Color",
  quantity: "Quantity",
};

export const FIELD_TYPES = {
  fullName: "text",
  email: "email",
  password: "password",
};

export const CONTACT_TYPES = {
  fullName: "text",
  email: "email",
  phoneNo: "number",
  message: "text",
};

export const PRODUCT_FIELD_TYPES = {
  productName: "text",
  description: "text",
  price: "number",
  discount: "number",
  color: "text",
  quantity: "number",
};
