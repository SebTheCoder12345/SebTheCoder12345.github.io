import { SiGithub, SiInstagram, SiTiktok, SiX, SiYoutube } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import SITE from "../content.js";

const ICONS = {
  GitHub: SiGithub,
  LinkedIn: FaLinkedin,
  X: SiX,
  Twitter: SiX,
  YouTube: SiYoutube,
  Instagram: SiInstagram,
  TikTok: SiTiktok,
};

// SITE.links with the matching icon component attached.
export const LINKS = (SITE.links || []).map((link) => ({
  ...link,
  Icon: ICONS[link.name] || SiGithub,
  id: link.name.toLowerCase(),
}));
