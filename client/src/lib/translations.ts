export type Language = 'en' | 'zh';

export interface Translation {
  // Navigation
  home: string;
  plants: string;
  categories: string;
  trackOrders: string;
  contact: string;
  admin: string;
  
  // Hero Section
  heroTitle: string;
  heroSubtitle: string;
  
  // Categories
  categoriesTitle: string;
  outdoorFlowers: string;
  fruitPlants: string;
  viewAll: string;
  
  // Products
  featuredPlantsTitle: string;
  price: string;
  inStock: string;
  outOfStock: string;
  addToCart: string;
  
  // Cart
  shoppingCart: string;
  cartEmpty: string;
  quantity: string;
  total: string;
  checkout: string;
  
  // Checkout
  customerInformation: string;
  fullName: string;
  email: string;
  phone: string;
  deliveryMethod: string;
  pickup: string;
  shipping: string;
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  pickupLocationAddress: string;
  shippingAddress: string;
  city: string;
  state: string;
  zipCode: string;
  specialInstructions: string;
  placeOrder: string;
  orderTotal: string;
  shippingFee: string;
  
  // Order Status
  pending: string;
  confirmed: string;
  ready: string;
  completed: string;
  cancelled: string;
  
  // Order Tracking
  trackOrdersTitle: string;
  enterEmail: string;
  searchOrders: string;
  orderHistory: string;
  noOrdersFound: string;
  orderNumber: string;
  orderDate: string;
  orderStatus: string;
  deliveryInfo: string;
  orderItems: string;
  
  // Footer
  aboutUs: string;
  ourStory: string;
  visitUs: string;
  businessHours: string;
  followUs: string;
  
  // About Page
  aboutTitle: string;
  ourStoryContent: string;
  ourMission: string;
  ourMissionContent: string;
  whatWeOffer: string;
  whatWeOfferContent: string;
  visitUsContent: string;
  
  // Admin
  adminPanel: string;
  products: string;
  orders: string;
  calendar: string;
  addProduct: string;
  editProduct: string;
  productName: string;
  productNameChinese: string;
  description: string;
  descriptionChinese: string;
  category: string;
  categoryChinese: string;
  stockQuantity: string;
  images: string;
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  status: string;
  customer: string;
  actions: string;
  viewDetails: string;
  updateStatus: string;
  logout: string;
  
  // Common
  loading: string;
  error: string;
  success: string;
  back: string;
  close: string;
  confirm: string;
  search: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    // Navigation
    home: "Home",
    plants: "Plants", 
    categories: "Categories",
    trackOrders: "Track Orders",
    contact: "Contact",
    admin: "Admin",
    
    // Hero Section
    heroTitle: "Transform Your Garden",
    heroSubtitle: "Discover plants and flowers you love from our premium collections",
    
    // Categories
    categoriesTitle: "Shop by Category",
    outdoorFlowers: "Outdoor Flowers",
    fruitPlants: "Fruit Plants",
    viewAll: "View All",
    
    // Products
    featuredPlantsTitle: "Featured Plants",
    price: "Price",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    addToCart: "Add to Cart",
    
    // Cart
    shoppingCart: "Shopping Cart",
    cartEmpty: "Your cart is empty",
    quantity: "Quantity",
    total: "Total",
    checkout: "Checkout",
    
    // Checkout
    customerInformation: "Customer Information",
    fullName: "Full Name",
    email: "Email",
    phone: "Phone",
    deliveryMethod: "Delivery Method",
    pickup: "Pickup",
    shipping: "Shipping",
    pickupDate: "Pickup Date",
    pickupTime: "Pickup Time",
    pickupLocation: "Pickup Location",
    pickupLocationAddress: "37863 Blacow Rd, Fremont, CA 94536",
    shippingAddress: "Shipping Address",
    city: "City",
    state: "State",
    zipCode: "ZIP Code",
    specialInstructions: "Special Instructions",
    placeOrder: "Place Order",
    orderTotal: "Order Total",
    shippingFee: "Shipping Fee",
    
    // Order Status
    pending: "Pending",
    confirmed: "Confirmed",
    ready: "Ready",
    completed: "Completed",
    cancelled: "Cancelled",
    
    // Order Tracking
    trackOrdersTitle: "Track Your Orders",
    enterEmail: "Enter your email address to view order history",
    searchOrders: "Search Orders",
    orderHistory: "Order History",
    noOrdersFound: "No orders found for this email address",
    orderNumber: "Order #",
    orderDate: "Order Date",
    orderStatus: "Status",
    deliveryInfo: "Delivery Information",
    orderItems: "Order Items",
    
    // Footer
    aboutUs: "About Us",
    ourStory: "Our Story",
    visitUs: "Visit Us",
    businessHours: "Business Hours",
    followUs: "Follow Us",
    
    // About Page
    aboutTitle: "About Xu's Nursery",
    ourStoryContent: "We are seasoned garden enthusiasts who moved from China to Fremont with a passion for bringing the beauty of plants and flowers to our community. Our expertise spans both traditional Chinese gardening techniques and modern horticultural practices.",
    ourMission: "Our Mission",
    ourMissionContent: "To provide high-quality plants and flowers while sharing our knowledge and passion for gardening with fellow plant lovers in the Bay Area.",
    whatWeOffer: "What We Offer",
    whatWeOfferContent: "Specializing in outdoor flowers and fruit plants, we carefully select each variety for quality and local growing conditions. From vibrant chrysanthemums to productive grape vines, every plant is chosen with care.",
    visitUsContent: "Visit our nursery to explore our collection and get personalized gardening advice.",
    
    // Admin
    adminPanel: "Admin Panel",
    products: "Products",
    orders: "Orders",
    calendar: "Calendar",
    addProduct: "Add Product",
    editProduct: "Edit Product",
    productName: "Product Name",
    productNameChinese: "Product Name (Chinese)",
    description: "Description",
    descriptionChinese: "Description (Chinese)",
    category: "Category",
    categoryChinese: "Category (Chinese)",
    stockQuantity: "Stock Quantity",
    images: "Images",
    save: "Save",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    status: "Status",
    customer: "Customer",
    actions: "Actions",
    viewDetails: "View Details",
    updateStatus: "Update Status",
    logout: "Logout",
    
    // Common
    loading: "Loading...",
    error: "Error",
    success: "Success",
    back: "Back",
    close: "Close",
    confirm: "Confirm",
    search: "Search",
  },
  
  zh: {
    // Navigation
    home: "首页",
    plants: "植物",
    categories: "分类",
    trackOrders: "订单查询",
    contact: "联系我们",
    admin: "管理",
    
    // Hero Section
    heroTitle: "打造您的花园",
    heroSubtitle: "从我们的精选系列中发现您喜爱的植物和花卉",
    
    // Categories
    categoriesTitle: "按类别购买",
    outdoorFlowers: "户外花卉",
    fruitPlants: "果树植物",
    viewAll: "查看全部",
    
    // Products
    featuredPlantsTitle: "精选植物",
    price: "价格",
    inStock: "有库存",
    outOfStock: "缺货",
    addToCart: "加入购物车",
    
    // Cart
    shoppingCart: "购物车",
    cartEmpty: "您的购物车是空的",
    quantity: "数量",
    total: "总计",
    checkout: "结账",
    
    // Checkout
    customerInformation: "客户信息",
    fullName: "姓名",
    email: "邮箱",
    phone: "电话",
    deliveryMethod: "配送方式",
    pickup: "自取",
    shipping: "快递",
    pickupDate: "自取日期",
    pickupTime: "自取时间",
    pickupLocation: "自取地点",
    pickupLocationAddress: "37863 Blacow Rd, Fremont, CA 94536",
    shippingAddress: "快递地址",
    city: "城市",
    state: "州",
    zipCode: "邮编",
    specialInstructions: "特殊说明",
    placeOrder: "下单",
    orderTotal: "订单总额",
    shippingFee: "快递费",
    
    // Order Status
    pending: "待处理",
    confirmed: "已确认",
    ready: "准备就绪",
    completed: "已完成",
    cancelled: "已取消",
    
    // Order Tracking
    trackOrdersTitle: "查询您的订单",
    enterEmail: "输入您的邮箱地址查看订单历史",
    searchOrders: "搜索订单",
    orderHistory: "订单历史",
    noOrdersFound: "未找到此邮箱的订单",
    orderNumber: "订单号 #",
    orderDate: "订单日期",
    orderStatus: "状态",
    deliveryInfo: "配送信息",
    orderItems: "订单项目",
    
    // Footer
    aboutUs: "关于我们",
    ourStory: "我们的故事",
    visitUs: "来访我们",
    businessHours: "营业时间",
    followUs: "关注我们",
    
    // About Page
    aboutTitle: "关于徐氏苗圃",
    ourStoryContent: "我们是经验丰富的园艺爱好者，从中国移居到弗里蒙特，致力于将植物和花卉的美丽带给我们的社区。我们的专业知识涵盖传统中式园艺技术和现代园艺实践。",
    ourMission: "我们的使命",
    ourMissionContent: "提供高品质的植物和花卉，同时与湾区的植物爱好者分享我们的园艺知识和热情。",
    whatWeOffer: "我们的提供",
    whatWeOfferContent: "专门提供户外花卉和果树植物，我们精心挑选每个品种，确保质量和适合本地种植条件。从鲜艳的菊花到高产的葡萄藤，每一株植物都经过精心挑选。",
    visitUsContent: "欢迎来到我们的苗圃探索我们的收藏，获得个性化的园艺建议。",
    
    // Admin
    adminPanel: "管理面板",
    products: "产品",
    orders: "订单",
    calendar: "日历",
    addProduct: "添加产品",
    editProduct: "编辑产品",
    productName: "产品名称",
    productNameChinese: "产品名称（中文）",
    description: "描述",
    descriptionChinese: "描述（中文）",
    category: "类别",
    categoryChinese: "类别（中文）",
    stockQuantity: "库存数量",
    images: "图片",
    save: "保存",
    cancel: "取消",
    edit: "编辑",
    delete: "删除",
    status: "状态",
    customer: "客户",
    actions: "操作",
    viewDetails: "查看详情",
    updateStatus: "更新状态",
    logout: "退出登录",
    
    // Common
    loading: "加载中...",
    error: "错误",
    success: "成功",
    back: "返回",
    close: "关闭",
    confirm: "确认",
    search: "搜索",
  }
};