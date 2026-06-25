import { Share2, MessageCircle, Play, Camera, Mail, Phone, MapPin, Link2 } from "lucide-react";

export const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: Share2,
  twitter: MessageCircle,
  youtube: Play,
  instagram: Camera,
  linkedin: Link2,
  mail: Mail,
};

export { Mail, Phone, MapPin, Share2, MessageCircle, Play, Camera, Link2 };
