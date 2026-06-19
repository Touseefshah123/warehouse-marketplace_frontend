// Centralized imports for components

// Global
import Footer from "@/components/use-case/global/Footer";
import NavbarComponent from "@/components/use-case/global/NavbarComponent";
import SideNavbar from "@/components/use-case/global/SideNavbar/SideNavbar";
import TopNavbar from "@/components/use-case/global/TopNavbar/TopNavbar";
import DonutChart from "@/components/use-case/global/Graphs/DonutChart";
import Checkbox from "@/components/common/Checkbox";
import SelectComponent from "@/components/common/SelectComponent";
import StyledDivider from "@/components/common/StyledDivider";
import { TextInput } from "@/components/common/microComponents/TextInput";
import { SelectInput } from "@/components/common/microComponents/SelectInput";
import Spinner from "@/components/common/microComponents/Spinner";
import { PropertyCardComponent, PropertyCardComponent_Compressed } from "@/components/common/PropertyCardComponent";

// Common - Badges
import { AvailableNow_Badge } from "@/components/common/badges/StorageBadges";
import { Simple_Badge } from "@/components/common/badges/StorageBadges";
import { VerifiedFacility_Badge } from "@/components/common/badges/StorageBadges";

// AUTHENTICATION
import Progress_RegistrationSteps from "@/components/use-case/auth/Register/Progress_RegistrationSteps";
import ChooseAccountType from "@/components/use-case/auth/Register/ChooseAccountType";
// AUTHENTICATION - Business
import Step1_BusinessRegistration from "@/components/use-case/auth/Register/Business/Step1_BusinessRegistration";
import Step2_BusinessRegistration from "@/components/use-case/auth/Register/Business/Step2_BusinessRegistration";
import Step3_BusinessRegistration from "@/components/use-case/auth/Register/Business/Step3_BusinessRegistration";
import Step4_BusinessRegistration from "@/components/use-case/auth/Register/Business/Step4_BusinessRegistration";
import Step5_BusinessRegistration from "@/components/use-case/auth/Register/Business/Step5_BusinessRegistration";
// AUTHENTICATION - Indivisual
import Step1_IndivisualRegistration from "@/components/use-case/auth/Register/Indivisual/Step1_IndivisualRegistration";
import Step2_IndivisualRegistration from "@/components/use-case/auth/Register/Indivisual/Step2_IndivisualRegistration";
import Step3_IndivisualRegistration from "@/components/use-case/auth/Register/Indivisual/Step3_IndivisualRegistration";
// AUTHENTICATION - Warehouse
import Step1_WarehouseRegistration from "@/components/use-case/auth/Register/Warehouse/Step1_WarehouseRegistration";
import Step2_WarehouseRegistration from "@/components/use-case/auth/Register/Warehouse/Step2_WarehouseRegistration";
import Step3_WarehouseRegistration from "@/components/use-case/auth/Register/Warehouse/Step3_WarehouseRegistration";
import Step4_WarehouseRegistration from "@/components/use-case/auth/Register/Warehouse/Step4_WarehouseRegistration";
import Step5_WarehouseRegistration from "@/components/use-case/auth/Register/Warehouse/Step5_WarehouseRegistration";
import Step6_WarehouseRegistration from "@/components/use-case/auth/Register/Warehouse/Step6_WarehouseRegistration";

// Home Page
import HomeComponent from "@/components/use-case/main/HomeComponent";
import WhyFLX from "@/components/use-case/main/HomeComponent/sections/WhyFLX";
import Feedback from "@/components/use-case/main/HomeComponent/sections/Feedback";
import HowItWorks from "@/components/use-case/main/HomeComponent/sections/HowItWorks";
import PopularLogistics from "@/components/use-case/main/HomeComponent/sections/PopularLogistics";
import Partners from "@/components/use-case/main/HomeComponent/sections/Partners";
import Hero from "@/components/use-case/main/HomeComponent/sections/Hero";
import PartnerLogoAnimation from "@/components/use-case/main/HomeComponent/sections/PartnerLogoAnimation";
import ReviewsCarousel from "@/components/use-case/main/HomeComponent/sections/ReviewsCarousel";

// Search Page
import SearchResults from "@/components/use-case/main/Search/SearchResults";
import MapComponent from "@/components/use-case/main/Search/MapComponent";

// Warehouse Page
import { WarehouseView } from "@/components/use-case/main/WarehousePage";
import WarehouseDetails from "@/components/use-case/main/WarehousePage/sections/WarehouseDetails";
import WarehouseSummary from "@/components/use-case/main/WarehousePage/sections/WarehouseSummary";
import ReviewCard_Warehouse from "@/components/use-case/main/WarehousePage/microComponents/ReviewCard_Warehouse";
import WarehouseImageComponent from "@/components/use-case/main/WarehousePage/microComponents/WarehouseImageComponent";

// Warehouse Booking flow
import WarehouseSummary_Booking from "@/components/use-case/main/WarehouseBookingFlow/Summary_WarehouseBooking";
import Wizard_WarehouseBooking from "@/components/use-case/main/WarehouseBookingFlow/Wizard_WarehouseBooking";
import Progress_WarehouseBooking from "@/components/use-case/main/WarehouseBookingFlow/Progress_WarehouseBooking";
import InfoTable from "@/components/use-case/main/WarehouseBookingFlow/InfoTable";
import Step1_StorageDetails from "@/components/use-case/main/WarehouseBookingFlow/Forms/Step1_StorageDetails";
import Step2_InventoryDetails from "@/components/use-case/main/WarehouseBookingFlow/Forms/Step2_InventoryDetails";
import Step3_OpsAndHandling from "@/components/use-case/main/WarehouseBookingFlow/Forms/Step3_OpsAndHandling";
import Step4_ReviewBooking from "@/components/use-case/main/WarehouseBookingFlow/Forms/Step4_ReviewBooking";
import Step5_PaymentsAndBillings from "@/components/use-case/main/WarehouseBookingFlow/Forms/Step5_PaymentsAndBillings";

// CUSTOMER
import DashboardView from "@/components/use-case/main/Customer/Views/DashboardView";
import FinanceView_Customer from "@/components/use-case/main/Customer/Views/FinanceView_Customer";
import InventoryView_Customer from "@/components/use-case/main/Customer/Views/InventoryView_Customer";
import StatsCard from "@/components/common/StatsCard";
import Table_ActiveBookings from "@/components/use-case/main/Customer/Dashboard/Table_ActiveBookings";
import BarChart_Horizontal from "@/components/use-case/main/Customer/Dashboard/BarChart_Horizontal";

// BUSINESS
import DashboardView_Business from "@/components/use-case/main/Business/Views/DashboardView_Business";
import Table_BookingRequests from "@/components/use-case/main/Business/Dashboard/Table_BookingReguests";
import TodaysOperationsComponent from "@/components/use-case/main/Business/Dashboard/TodaysOperationsComponent";
import FinanceOverview from "@/components/use-case/main/Business/Dashboard/FinanceOverview";
import CapacityByStorageType from "@/components/use-case/main/Business/Dashboard/CapacityByStorageType";

// BUSINESS - Listings
import Step1_LocationSelection from "@/components/use-case/main/Business/Listings/Step1_LoactionSelection";
import Step2_StorageDetails from "@/components/use-case/main/Business/Listings/Step2_StorageDetails";
import Step3_CapacityAndAvailability from "@/components/use-case/main/Business/Listings/Step3_CapacityAndAvailability";
import Step4_Pricing from "@/components/use-case/main/Business/Listings/Step4_Pricing";
import Step5_OperationsAndSLAs from "@/components/use-case/main/Business/Listings/Step5_OperationsAndSLAs";
import Step6_Media from "@/components/use-case/main/Business/Listings/Step6_Media";
import Step7_ReviewsAndPublish from "@/components/use-case/main/Business/Listings/Step7_ReviewsAndPublish";


export {
  // Global
  Footer,
  NavbarComponent,
  SideNavbar,
  TopNavbar,
  DonutChart,
  Checkbox,
  SelectComponent,
  StyledDivider,
  TextInput,
  SelectInput,
  Spinner,
  PropertyCardComponent,
  PropertyCardComponent_Compressed,

  // Common
  AvailableNow_Badge,
  Simple_Badge,
  VerifiedFacility_Badge,

  // Home Page
  HomeComponent,
  Hero,
  PopularLogistics,
  HowItWorks,
  Partners,
  PartnerLogoAnimation,
  Feedback,
  ReviewsCarousel,
  WhyFLX,

  // Search Page
  SearchResults,
  MapComponent,

  // Warehouse Page
  WarehouseView,
  WarehouseDetails,
  WarehouseSummary,
  ReviewCard_Warehouse,
  WarehouseImageComponent,

  // Warehouse Booking flow
  WarehouseSummary_Booking,
  Wizard_WarehouseBooking,
  Progress_WarehouseBooking,
  InfoTable,
  Step1_StorageDetails,
  Step2_InventoryDetails,
  Step3_OpsAndHandling,
  Step4_ReviewBooking,
  Step5_PaymentsAndBillings,

  // CUSTOMER
  DashboardView,
  StatsCard,
  Table_ActiveBookings,
  BarChart_Horizontal,

  // BUSINESS
  DashboardView_Business,
  Table_BookingRequests,
  TodaysOperationsComponent,
  FinanceOverview,
  CapacityByStorageType,

  // Business - Listings
  Step1_LocationSelection,
  Step2_StorageDetails,
  Step3_CapacityAndAvailability,
  Step4_Pricing,
  Step5_OperationsAndSLAs,
  Step6_Media,
  Step7_ReviewsAndPublish,

  // AUTHENTICATION
  Progress_RegistrationSteps,
  ChooseAccountType,
  // Business
  Step1_BusinessRegistration,
  Step2_BusinessRegistration,
  Step3_BusinessRegistration,
  Step4_BusinessRegistration,
  Step5_BusinessRegistration,
  // Indivisual
  Step1_IndivisualRegistration,
  Step2_IndivisualRegistration,
  Step3_IndivisualRegistration,
  // Warehouse
  Step1_WarehouseRegistration,
  Step2_WarehouseRegistration,
  Step3_WarehouseRegistration,
  Step4_WarehouseRegistration,
  Step5_WarehouseRegistration,
  Step6_WarehouseRegistration,
};
