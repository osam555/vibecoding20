import type React from "react";
import { ShortFormVideo } from "./short-form-video";
import { CaptionAnimation, CountdownVideo } from "./tiktok";
import { TextMessageAnimation, Audiogram, YoutubeIntroOutro } from "./social";
import { ProductDemoVideo, PromoVideo, PhotoSlideshow } from "./commerce";
import { AdCreativeVideo, LaunchVideo, TestimonialVideo } from "./ads";
import { ChartAnimation, AnimatedInfographic, PresentationVideo } from "./data";
import { DiagramAnimation, ExplainerVideo, IsometricAnimation, RepoLaunchVideo, WhiteboardAnimation, WrappedVideo } from "./explain";
import { MapAnimation, RemotionVideo, BeatSyncEditing, KineticTypography } from "./misc";

// id = 스킬 이름, pack = iArt 팩 slug, frame = 대표 프레임
export type Scene = { id: string; pack: string; frame: number; component: React.FC };

export const SCENES: Scene[] = [
  { id: "short-form-video", pack: "tiktok-video-skills", frame: 75, component: ShortFormVideo },
  { id: "caption-animation", pack: "tiktok-video-skills", frame: 70, component: CaptionAnimation },
  { id: "countdown-video", pack: "tiktok-video-skills", frame: 60, component: CountdownVideo },
  { id: "text-message-animation", pack: "text-message-video-skills", frame: 72, component: TextMessageAnimation },
  { id: "audiogram", pack: "youtube-video-skills", frame: 50, component: Audiogram },
  { id: "youtube-intro-outro", pack: "youtube-video-skills", frame: 60, component: YoutubeIntroOutro },
  { id: "product-demo-video", pack: "ecommerce-video-skills", frame: 72, component: ProductDemoVideo },
  { id: "promo-video", pack: "ecommerce-video-skills", frame: 60, component: PromoVideo },
  { id: "photo-slideshow", pack: "ecommerce-video-skills", frame: 45, component: PhotoSlideshow },
  { id: "ad-creative-video", pack: "ad-video-skills", frame: 60, component: AdCreativeVideo },
  { id: "launch-video", pack: "ad-video-skills", frame: 72, component: LaunchVideo },
  { id: "testimonial-video", pack: "ad-video-skills", frame: 72, component: TestimonialVideo },
  { id: "chart-animation", pack: "data-animation-skills", frame: 66, component: ChartAnimation },
  { id: "animated-infographic", pack: "data-animation-skills", frame: 88, component: AnimatedInfographic },
  { id: "presentation-video", pack: "data-animation-skills", frame: 60, component: PresentationVideo },
  { id: "diagram-animation", pack: "explainer-video-skills", frame: 72, component: DiagramAnimation },
  { id: "explainer-video", pack: "explainer-video-skills", frame: 75, component: ExplainerVideo },
  { id: "isometric-animation", pack: "explainer-video-skills", frame: 72, component: IsometricAnimation },
  { id: "repo-launch-video", pack: "explainer-video-skills", frame: 50, component: RepoLaunchVideo },
  { id: "whiteboard-animation", pack: "explainer-video-skills", frame: 72, component: WhiteboardAnimation },
  { id: "wrapped-video", pack: "explainer-video-skills", frame: 60, component: WrappedVideo },
  { id: "map-animation", pack: "map-animation-skills", frame: 70, component: MapAnimation },
  { id: "remotion-video", pack: "motion-design-skills", frame: 60, component: RemotionVideo },
  { id: "beat-sync-editing", pack: "motion-design-skills", frame: 40, component: BeatSyncEditing },
  { id: "kinetic-typography", pack: "kinetic-typography-skills", frame: 75, component: KineticTypography },
];
