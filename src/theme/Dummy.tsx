import {FAQSupportButton} from 'assets/images';
import {WhoUsSupportButton} from 'assets/images';
import {MailUsSupportButton} from 'assets/images';
import {CallUsSupportButton} from 'assets/images';
import {WhatsappSupportButton} from 'assets/images';
import {
  History,
  Location2,
  Notification2,
  Loyality,
  Ratings,
  Lock2,
  HelpCenter,
  LogOut,
  Fav,
  RateApp,
} from 'assets/svgs';
import {Alert, Linking, Platform, Share} from 'react-native';

export const ProfileList = [
  {
    Title: 'تقييماتك و مشترياتك',
    Icon: <Ratings />,
    nav: 'Ratings',
  },
  {
    Title: 'برنامج نقاط التوفير',
    Icon: <Loyality />,
    nav: 'Loyality',
  },
  {
    Title: 'المفضلة',
    Icon: <Fav />,
    nav: 'Favourite',
  },
  {
    Title: 'طلباتي',
    Icon: <History />,
    nav: 'History',
  },
  {
    Title: 'عناويني',
    Icon: <Location2 />,
    nav: 'Addresses',
  },
  {
    Title: 'الاشعارات',
    Icon: <Notification2 />,
    nav: () => Linking.openSettings(),
  },
  {
    Title: 'مركز المساعدة',
    Icon: <HelpCenter />,
    nav: 'SupportCenter',
  },
];

export const ProfileList2 = [
  {
    Title: 'تغيير كلمة المرور',
    Icon: <Lock2 />,
    nav: 'ChangePassword',
  },
  {
    Title: 'ما هو التقييم الذي يستحقه التطبيق',
    Icon: <RateApp />,
  },
  {
    Title: 'تسجيل الخروج',
    Icon: <LogOut />,
  },
];

export const SupportList = [
  {
    Link: true,
    Image: WhatsappSupportButton,
    fun: () => Linking.openURL('whatsapp://send?text= &phone=+201558596061'),
  },
  {
    Link: true,
    Image: CallUsSupportButton,
    fun: () => Linking.openURL(`tel:+201558596061`),
  },
  {
    Link: true,
    Image: MailUsSupportButton,
    fun: () => Linking.openURL('mailto:appshoply@gmail.com'),
  },
  {
    Link: false,
    Image: FAQSupportButton,
    fun: 'FAQ',
  },
  {
    Link: false,
    Image: WhoUsSupportButton,
    fun: 'WhoUs',
  },
];

export const FAQS = [
  {
    question: 'طريقة إسترجاع المنتج الي اشتريته',
    answer:
      'هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص',
  },
  {
    question: 'شروط التوصيل المجاني',
    answer:
      'هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص',
  },
  {
    question: 'تتتبع طلبك بعد شحنه',
    answer:
      'هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص',
  },
];

export const DeletePolicy = [
  {
    question: 'حذف حسابك نهائي !!',
    answer:
      'سوف تفقد بياناتك بشكل نهائي من خلال حذف حسابك “  أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى',
  },
];
