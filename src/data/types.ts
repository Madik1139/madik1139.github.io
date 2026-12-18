export type Language = 'en' | 'id';

/**
 * Target layer on the 3D ModularCore object.
 * Imported by src/state/scrollStore.ts to stay strictly synchronized.
 */
export type SkillHighlightLayer = 'none' | 'frontend' | 'logic' | 'infra';

export type SandboxHighlightLayer = 'all' | 'frontend' | 'logic' | 'infra' | 'core';

export type SandboxDisplayMode = 'wireframe' | 'solid';

export type ChapterId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'contact'
  | 'sandbox';

export type AvailabilityState = 'open' | 'selective' | 'unavailable';

export type SocialPlatform = 'github' | 'linkedin' | 'website' | 'x' | 'email';

export type ProjectOwnership = 'company' | 'personal';

export type ProjectCategory = 'all' | 'web-gis' | '3d-cad' | 'mobile' | 'backend-ai';

export interface ChapterMeta {
  readonly id: ChapterId;
  readonly code: string;
  readonly navLabel: string;
  readonly chapterTitle: string;
  readonly blueprintSubtitle: string;
  readonly scrollTarget: number;
}

export interface PhotoRevealConfig {
  readonly realImageUrl: string;
  readonly blueprintImageUrl: string;
  readonly alt: string;
  readonly scanLabel: string;
  readonly toggleLabels: {
    readonly blueprint: string;
    readonly real: string;
  };
}

export interface ProfileMetric {
  readonly label: string;
  readonly value: string;
}

export interface ProfileData {
  readonly fullName: string;
  readonly monogram: string;
  readonly role: string;
  readonly tagline: string;
  readonly location: string;
  readonly scrollCueText: string;
  readonly availability: {
    readonly state: AvailabilityState;
    readonly label: string;
  };
  readonly resumePdf: {
    readonly url: string;
    readonly fileName: string;
    readonly buttonLabel: string;
    readonly printFallbackLabel: string;
  };
  readonly about: {
    readonly headline: string;
    readonly paragraphs: readonly string[];
    readonly metrics: readonly ProfileMetric[];
    readonly photoReveal: PhotoRevealConfig;
  };
}

export interface SkillItem {
  readonly name: string;
  readonly level?: string;
}

export interface SkillGroup {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly meshTarget: Exclude<SkillHighlightLayer, 'none'>;
  readonly meshLabel: string;
  readonly skills: readonly SkillItem[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly yearLabel: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly summary: string;
  readonly achievements: readonly string[];
  readonly techStack: readonly string[];
  readonly defaultExpanded?: boolean;
}

export interface EducationItem {
  readonly id: string;
  readonly period: string;
  readonly degree: string;
  readonly institution: string;
  readonly location?: string;
  readonly note?: string;
}

export interface CertificationItem {
  readonly id: string;
  readonly year: string;
  readonly name: string;
  readonly issuer: string;
  readonly credentialUrl?: string;
}

export interface ProjectCaseStudy {
  readonly challenge: string;
  readonly architecture: string;
  readonly result: string;
}

export interface ProjectGalleryItem {
  readonly url: string;
  readonly alt: string;
  readonly caption: string;
  readonly tag: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly role: string;
  readonly year: string;
  readonly ownership: ProjectOwnership;
  readonly categories: readonly Exclude<ProjectCategory, 'all'>[];
  readonly shortDescription: string;
  readonly thumbnailUrl: string;
  readonly thumbnailAlt: string;
  readonly gallery: readonly ProjectGalleryItem[];
  readonly accentColor: string;
  readonly techStack: readonly string[];
  readonly caseStudy: ProjectCaseStudy;
  readonly liveUrl?: string;
  readonly repoUrl?: string;
}

export interface ProjectCategoryFilter {
  readonly id: ProjectCategory;
  readonly label: string;
}

export interface ContactLink {
  readonly id: string;
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly handle: string;
  readonly url: string;
}

export interface ContactData {
  readonly headline: string;
  readonly description: string;
  readonly email: string;
  readonly copyButtonLabel: string;
  readonly copiedFeedbackLabel: string;
  readonly backToTopLabel: string;
  readonly links: readonly ContactLink[];
}

export interface SandboxLayerOption {
  readonly id: SandboxHighlightLayer;
  readonly label: string;
  readonly meshName: string;
  readonly displayTarget: string;
}

export interface SandboxData {
  readonly stageLabel: string;
  readonly dragHintDesktop: string;
  readonly dragHintMobileLocked: string;
  readonly dragHintMobileActive: string;
  readonly enableTouchLabel: string;
  readonly disableTouchLabel: string;
  readonly explodeLabel: string;
  readonly modeLabel: string;
  readonly layerLabel: string;
  readonly resetLabel: string;
  readonly reducedMotionNote: string;
  readonly layerOptions: readonly SandboxLayerOption[];
}

export interface UIStrings {
  readonly skipToContent: string;
  readonly topBar: {
    readonly mobileNavAria: string;
    readonly languageGroupAria: string;
    readonly pdfPrintTitle: string;
    readonly pdfCompactLabel: string;
  };
  readonly jumpRail: {
    readonly navAria: string;
    readonly jumpToPrefix: string;
  };
  readonly blueprintBg: {
    readonly sysLabel: string;
    readonly gridLabel: string;
  };
  readonly hero: {
    readonly inspectProfileLabel: string;
    readonly mobileStageLabel: string;
    readonly desktopStageLabel: string;
    readonly sheetTag: string;
    readonly webglLiveLabel: string;
    readonly staticBlueprintLabel: string;
  };
  readonly photoReveal: {
    readonly sheetTag: string;
    readonly modeGroupAria: string;
  };
  readonly skills: {
    readonly corridorTitle: string;
    readonly pinnedSuffix: string;
    readonly hudIdle: string;
    readonly hudLayers: Record<Exclude<SkillHighlightLayer, 'none'>, string>;
  };
  readonly experience: {
    readonly detailsLabel: string;
    readonly collapseLabel: string;
    readonly highlightsSuffix: string;
    readonly educationHeading: string;
    readonly certificationsHeading: string;
  };
  readonly projects: {
    readonly totalBuildsLabel: string;
    readonly filterGroupAria: string;
    readonly categories: readonly ProjectCategoryFilter[];
    readonly ownershipLabels: Record<ProjectOwnership, string>;
    readonly inspectAriaPrefix: string;
    readonly caseStudyLabel: string;
    readonly liveLabel: string;
    readonly codeLabel: string;
    readonly previewPendingLabel: string;
    readonly emptyFilterMessage: string;
    readonly resetFilterLabel: string;
    readonly modal: {
      readonly closeAria: string;
      readonly challengeHeading: string;
      readonly architectureHeading: string;
      readonly resultHeading: string;
      readonly liveDemoLabel: string;
      readonly sourceCodeLabel: string;
      readonly escToCloseLabel: string;
      readonly galleryPrevAria: string;
      readonly galleryNextAria: string;
      readonly galleryViewPrefix: string;
    };
  };
  readonly contact: {
    readonly sheetTag: string;
    readonly statusBadge: string;
    readonly sendEmailLabel: string;
    readonly copiedAriaSuffix: string;
    readonly nextLabCue: string;
    readonly inspectLabLabel: string;
  };
  readonly sandbox: {
    readonly sheetTag: string;
    readonly statusActive: string;
    readonly statusStandby: string;
    readonly mobileSafeLabel: string;
    readonly fullscreenStageLabel: string;
    readonly compactStageLabel: string;
    readonly fullscreenBadge: string;
    readonly wheelZoomOn: string;
    readonly wheelZoomOff: string;
    readonly wheelZoomTitle: string;
    readonly zoomOutAria: string;
    readonly zoomInAria: string;
    readonly controlsLabel: string;
    readonly hideControlsAria: string;
    readonly showControlsAria: string;
    readonly fullscreenLabel: string;
    readonly exitLabel: string;
    readonly enterFullscreenAria: string;
    readonly exitFullscreenAria: string;
    readonly escExitSuffix: string;
    readonly targetPrefix: string;
    readonly orientationLabel: string;
    readonly resetAria: string;
    readonly shellModeAria: string;
    readonly layerHighlightAria: string;
    readonly controlsAria: string;
    readonly wireframeLabel: string;
    readonly solidLabel: string;
    readonly footerPrefix: string;
    readonly returnTopLabel: string;
    readonly fullscreenDialogAria: string;
  };
}

export interface CVData {
  readonly meta: {
    readonly siteTitle: string;
    readonly siteDescription: string;
    readonly lastUpdated: string;
  };
  readonly chapters: readonly ChapterMeta[];
  readonly profile: ProfileData;
  readonly skillGroups: readonly SkillGroup[];
  readonly experiences: readonly ExperienceItem[];
  readonly education: readonly EducationItem[];
  readonly certifications: readonly CertificationItem[];
  readonly projects: readonly ProjectItem[];
  readonly contact: ContactData;
  readonly sandbox: SandboxData;
  readonly ui: UIStrings;
}
