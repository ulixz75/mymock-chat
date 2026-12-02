export type PlatformId =
  | 'whatsapp'
  | 'whatsapp_group'
  | 'telegram'
  | 'instagram_dm'
  | 'instagram_comment'
  | 'imessage'
  | 'messenger'
  | 'android_sms'
  | 'tiktok_comment'
  | 'twitter_dm'
  | 'google_review'
  | 'trustpilot_review'
  | 'instagram_story'
  | 'push_notification'
  | 'whatsapp_video_call'
  | 'zoom_meeting'
  | 'google_meet_meeting';

export type MockType = 'chat' | 'comment' | 'review' | 'story' | 'notification' | 'video_call' | 'meeting';

export type ThemeMode = 'light' | 'dark';

export type DeviceType =
  | 'iphone_16_pro'
  | 'iphone_classic'
  | 'android'
  | 'frameless'
  | 'social_card';

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';
export type MessageSender = 'me' | 'other' | 'system';
export type MessageType = 'text' | 'image' | 'voice' | 'system';

export interface MessageReaction {
  emoji: string;
  count?: number;
  userLiked?: boolean;
}

export interface QuotedReply {
  senderName: string;
  text: string;
  mediaUrl?: string;
  isMe?: boolean;
}

export interface Message {
  id: string;
  sender: MessageSender;
  type: MessageType;
  text: string;
  time: string;
  status: MessageStatus;
  mediaUrl?: string;
  voiceDuration?: string;
  voiceProgress?: number; // 0-100
  isVoicePlayed?: boolean;
  voiceWaveform?: number[]; // alturas 10-100 para grafica, editable por usuario
  reactions?: MessageReaction[];
  replyTo?: QuotedReply;
  senderId?: string; // Links to GroupMember.id for group chats
  senderName?: string; // For group chats
  senderAvatar?: string;
}

export interface MockComment {
  id: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  isVerified: boolean;
  content: string;
  timeAgo: string;
  likesCount: string;
  isLiked: boolean;
  pinned?: boolean;
  isAuthor?: boolean;
  replies?: MockComment[];
}

export interface StatusBarConfig {
  time: string;
  batteryLevel: number;
  isCharging: boolean;
  showBatteryPercentage: boolean;
  wifiSignal: number; // 1-4
  cellularSignal: number; // 1-4
  networkType: '5G' | '4G' | 'LTE' | 'WiFi' | 'None';
  showAirplane: boolean;
  carrier: string;
  showDynamicIsland: boolean;
  showStatusBar: boolean;
}

export interface ContactConfig {
  name: string;
  username: string;
  avatar: string;
  statusText: string;
  isVerified: boolean;
  isOnline: boolean;
  isTyping?: boolean;
  customSubtext?: string;
  phoneOrEmail?: string;
}

export interface MeUserConfig {
  name: string;
  username: string;
  avatar: string;
}

export interface ChatConfig {
  chatWallpaper: 'default' | 'whatsapp_pattern' | 'solid' | 'custom_image';
  customWallpaperUrl?: string;
  wallpaperColor?: string;
  showDateHeader: boolean;
  dateHeaderText: string;
  showEncryptionNotice: boolean;
  encryptionNoticeText: string;
  inputPlaceholder: string;
  showBottomBar: boolean;
  isSMSMode?: boolean; // For iMessage (Green bubble vs Blue bubble)
  instagramGradientBubbles?: boolean;
}

export interface CommentConfig {
  postOwnerUsername: string;
  postOwnerAvatar: string;
  postDescription?: string;
  postTimeAgo?: string;
  comments: MockComment[];
  totalCommentsCount?: string;
}

export interface ReviewConfig {
  businessName: string;
  businessAvatar: string;
  businessAddress?: string;
  rating: number; // 1-5
  reviewDate: string; // ej. hace 2 días
  authorName: string;
  authorAvatar: string;
  isLocalGuide?: boolean;
  reviewCount?: string; // ej. 23 reseñas
  content: string;
  helpfulCount?: string; // ej. 12 personas encontraron útil
  ownerResponse?: string;
  ownerResponseDate?: string;
  verifiedPurchase?: boolean;
  platformLabel: 'google' | 'trustpilot';
  trustScore?: string; // ej. 4.8
}

export interface StoryConfig {
  storyOwnerUsername: string;
  storyOwnerAvatar: string;
  storyImageUrl: string;
  mode: 'reply' | 'poll';
  pollQuestion?: string;
  pollOptions?: [string, string]; // ej. ["Sí","No"]
  pollPercent?: [number, number]; // ej. [68,32]
  replyText?: string; // texto en caja de respuesta
  viewerCount?: string; // ej. Visto por 1.2k
}

export interface PushConfig {
  appName: string;
  appIcon: string;
  title: string;
  body: string;
  timeAgo: string; // ej. ahora, hace 2 min
  badgeCount?: number;
  pushStyle: 'ios' | 'android';
  showActions?: boolean;
}

/** Datos visuales compartidos por las pantallas de llamadas y reuniones. */
export interface VideoCallConfig {
  participants?: CallParticipant[];
  layout?: 'gallery' | 'speaker';
  microphoneMuted?: boolean;
  cameraOff?: boolean;
  recording?: boolean;
  chatText?: string;
  mode: 'incoming' | 'active' | 'missed';
  duration: string;
  meetingTitle: string;
  meetingCode: string;
  participantCount: number;
  showSelfView: boolean;
  showChatPanel: boolean;
}

/** Una imagen representa un fotograma de cámara; no se solicita acceso a dispositivos. */
export interface CallParticipant {
  id: string;
  name: string;
  image: string;
  cameraOff: boolean;
  muted: boolean;
}

export interface ExportSettings {
  format: 'png' | 'jpeg' | 'webp';
  scale: 1 | 2 | 3 | 4;
  padding: number;
  backgroundStyle: 'transparent' | 'gradient_purple' | 'gradient_ocean' | 'gradient_sunset' | 'dark' | 'light' | 'none';
  showShadow: boolean;
  roundedCanvas: boolean;
  aspectRatio: 'auto' | '1:1' | '9:16' | '4:5';
}

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  color: string;
  role?: 'host' | 'admin' | 'member';
  subtitle?: string;
}

export interface GroupConfig {
  groupName: string;
  groupIcon: string;
  description?: string;
  members: GroupMember[];
}

export interface MockState {
  id: string;
  title: string;
  platform: PlatformId;
  mockType: MockType;
  theme: ThemeMode;
  device: DeviceType;
  statusBar: StatusBarConfig;
  contact: ContactConfig;
  meUser: MeUserConfig;
  chat: ChatConfig;
  messages: Message[];
  groupConfig?: GroupConfig;
  commentConfig: CommentConfig;
  reviewConfig: ReviewConfig;
  storyConfig: StoryConfig;
  pushConfig: PushConfig;
  videoCallConfig: VideoCallConfig;
  exportSettings: ExportSettings;
}

export interface TemplatePreset {
  id: string;
  title: string;
  category: 'testimonial' | 'sales' | 'support' | 'viral' | 'instagram' | 'whatsapp';
  description: string;
  platform: PlatformId;
  mockType: MockType;
  previewThumbnail?: string;
  data: Partial<MockState>;
}
