/**
 * Material Symbols (Rounded, filled) used on the "Qué debes tener en cuenta" cards and the
 * home page's module cards.
 * Imported one by one so only these icons end up in the pages (no icon font, no request to Google).
 * Browse others at https://fonts.google.com/icons and add them here by name.
 */
import StorefrontIcon from '@material-symbols/svg-400/rounded/storefront-fill.svg';
import BusinessCenterIcon from '@material-symbols/svg-400/rounded/business_center-fill.svg';
import LinkIcon from '@material-symbols/svg-400/rounded/link-fill.svg';
import ManageAccountsIcon from '@material-symbols/svg-400/rounded/manage_accounts-fill.svg';
import FlagIcon from '@material-symbols/svg-400/rounded/flag-fill.svg';
import CategoryIcon from '@material-symbols/svg-400/rounded/category-fill.svg';
import GroupsIcon from '@material-symbols/svg-400/rounded/groups-fill.svg';
import TargetIcon from '@material-symbols/svg-400/rounded/target-fill.svg';
import LocationOnIcon from '@material-symbols/svg-400/rounded/location_on-fill.svg';
import Diversity3Icon from '@material-symbols/svg-400/rounded/diversity_3-fill.svg';
import FilterAltIcon from '@material-symbols/svg-400/rounded/filter_alt-fill.svg';
import PersonCheckIcon from '@material-symbols/svg-400/rounded/person_check-fill.svg';
import SavingsIcon from '@material-symbols/svg-400/rounded/savings-fill.svg';
import AccountBalanceWalletIcon from '@material-symbols/svg-400/rounded/account_balance_wallet-fill.svg';
import CalendarMonthIcon from '@material-symbols/svg-400/rounded/calendar_month-fill.svg';
import MonitoringIcon from '@material-symbols/svg-400/rounded/monitoring-fill.svg';
import HandshakeIcon from '@material-symbols/svg-400/rounded/handshake-fill.svg';
import VerifiedIcon from '@material-symbols/svg-400/rounded/verified-fill.svg';
import BlockIcon from '@material-symbols/svg-400/rounded/block-fill.svg';
import VerifiedUserIcon from '@material-symbols/svg-400/rounded/verified_user-fill.svg';
import RuleIcon from '@material-symbols/svg-400/rounded/rule-fill.svg';
import RestaurantIcon from '@material-symbols/svg-400/rounded/restaurant-fill.svg';
import CopyrightIcon from '@material-symbols/svg-400/rounded/copyright-fill.svg';
import GavelIcon from '@material-symbols/svg-400/rounded/gavel-fill.svg';
import PhotoCameraIcon from '@material-symbols/svg-400/rounded/photo_camera-fill.svg';
import VisibilityIcon from '@material-symbols/svg-400/rounded/visibility-fill.svg';
import StarShineIcon from '@material-symbols/svg-400/rounded/star_shine-fill.svg';
import TouchAppIcon from '@material-symbols/svg-400/rounded/touch_app-fill.svg';
import BarChartIcon from '@material-symbols/svg-400/rounded/bar_chart-fill.svg';
import PaidIcon from '@material-symbols/svg-400/rounded/paid-fill.svg';
import FactCheckIcon from '@material-symbols/svg-400/rounded/fact_check-fill.svg';
import TrendingUpIcon from '@material-symbols/svg-400/rounded/trending_up-fill.svg';
import SettingsIcon from '@material-symbols/svg-400/rounded/settings-fill.svg';
import GroupIcon from '@material-symbols/svg-400/rounded/group-fill.svg';
import CreditCardIcon from '@material-symbols/svg-400/rounded/credit_card-fill.svg';
import ImageIcon from '@material-symbols/svg-400/rounded/image-fill.svg';
import WarningIcon from '@material-symbols/svg-400/rounded/warning-fill.svg';

export const materialIcons = {
  storefront: StorefrontIcon,
  business_center: BusinessCenterIcon,
  link: LinkIcon,
  manage_accounts: ManageAccountsIcon,
  flag: FlagIcon,
  category: CategoryIcon,
  groups: GroupsIcon,
  target: TargetIcon,
  location_on: LocationOnIcon,
  diversity_3: Diversity3Icon,
  filter_alt: FilterAltIcon,
  person_check: PersonCheckIcon,
  savings: SavingsIcon,
  account_balance_wallet: AccountBalanceWalletIcon,
  calendar_month: CalendarMonthIcon,
  monitoring: MonitoringIcon,
  handshake: HandshakeIcon,
  verified: VerifiedIcon,
  block: BlockIcon,
  verified_user: VerifiedUserIcon,
  rule: RuleIcon,
  restaurant: RestaurantIcon,
  copyright: CopyrightIcon,
  gavel: GavelIcon,
  photo_camera: PhotoCameraIcon,
  visibility: VisibilityIcon,
  star_shine: StarShineIcon,
  touch_app: TouchAppIcon,
  bar_chart: BarChartIcon,
  paid: PaidIcon,
  fact_check: FactCheckIcon,
  trending_up: TrendingUpIcon,
  settings: SettingsIcon,
  group: GroupIcon,
  credit_card: CreditCardIcon,
  image: ImageIcon,
  warning: WarningIcon,
} as const;

export type MaterialIconName = keyof typeof materialIcons;
