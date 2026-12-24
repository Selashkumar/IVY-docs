---
title: Front end (ivy-app)
sidebar_position: 1
---


Inventory of the components, directives, pipes, services, utils, models and global styles that already exist in `ivy-app` (branch `feature/brands-storyboard-v2`, 23 Dec 2026). Paths are relative to the repo root. The Brands Storyboard code (`src/app/users/brands/brand-storyboard`, `src/app/shared/scenes`, `src/app/shared/directives`, `src/app/shared/utils/time-format.util.ts`) is left out, because it is the code being compared.

Contents:
1. Components
2. Directives, pipes, services, utils and models
3. Global styles, mixins and UI guidelines

---

# Part 1. Components


Branch read: `feature/brands-storyboard-api`. Excluded from this list: `src/app/users/brands/brand-storyboard`, `src/app/shared/scenes`, `src/app/shared/directives`.

## Existing dialog, toast and snackbar mechanisms

- **Angular Material dialog and snackbar are not used anywhere.** No file imports `MatDialog`, `MatSnackBar`, `@angular/material/dialog` or `@angular/material/snack-bar`. `@angular/cdk/overlay` is not imported either.
- `@angular/material` 21 and `@angular/cdk` 21 are installed. The parts in use are: menu (12 imports), table (7), sort (5), cdk/drag-drop (5), paginator (3), datepicker (3), button, card and core (2 each), and expansion, icon, select and slide-toggle (1 each).
- `ngx-toastr` ^19 is in package.json but nothing uses it. Its only reference is a commented-out import in `src/app/users/account/change-password/change-password.component.ts`. No `provideToastr` call exists.
- No NgbModal, SweetAlert or jQuery `.modal()` calls.
- **What the project uses instead:**
  - Dialogs and pop-ups are hand-built components: `app-side-panel` (slide-in right panel), `app-right-menu`, `app-delete-confirmation` (inline Yes/No in the table row), `app-opportunity-popover`, and the feature modals listed below.
  - About 13 templates use their own `modal` CSS markup inline, for example music, bulk-upload bu-step2/bu-step4, clips-cuts, draft-landing, platform-connection, amplify steps1a/steps3.
  - Toast-style feedback is `app-inline-status-message`. A few admin/clips pages also have their own `toast` markup inline.

Notes:
- All components use `@Input()`/`@Output()` decorators. None of the listed components uses signal `input()`/`output()`/`model()`.
- All form-field components extend the abstract class `BaseControlField` (`src/app/components/newcomponents/form-fields/base-control-field.ts`). Each of them inherits these inputs, written as "+Base" in the tables:
  - `controlName: string`, `group?: FormGroup`
  - `wrapperNgClass`, `wrapperClass`, `wrapperStyle`
  - `label: string`, `labelTpl`, `labelClass`, `labelStyle`, `required: boolean`
  - `errorText`, `errorTpl`, `errorClass`, `errorStyle`, `errorRawTpl`
  - `helpText`, `helpTpl`, `helpBeforeError: boolean`
  - `fieldId`, `extraTpl`, `rowClass`
- "Proj" means the `<ng-content>` projection slots. "-" means none.

---

## Loaders

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-loader | LoaderComponent | src/app/components/loader/loader.component.ts | progress: number, condition: boolean | - | - | Upload progress bar with % and a fixed "file is being uploaded" message |
| app-lottie-loader | LottieLoaderComponent | src/app/components/newcomponents/lottie-loader/lottie-loader.component.ts | label: string ('Loading'), variant: 'page'\|'section'\|'compact'\|'overlay'\|'table', showDelay: number (400) | loopComplete: void | - | Standard pink Lottie "bubbles" loader. lottie-web is lazy-loaded |
| (class, not a component) | PageLoadOverlay | src/app/components/newcomponents/page-load-overlay.ts | start(el), done() methods | - | - | Pager-click loading state shared by common-table and accordion-table. Holds the loader over the rows, with a minimum visible time, a fade, and a 15s safety timeout |
| app-clips-loading | ClipsLoadingComponent | src/app/components/newcomponents/clips-loading/clips-loading.component.ts | data: any, showShare: boolean | - | - | Clip upload/publish progress row ("Uploading..." to "Published") |
| app-a-pageloader | APageloaderComponent | src/app/admin/a-pageloader/a-pageloader.component.ts | - | - | - | Admin-area full-page loader (admin only) |

## Dialogs and pop-ups

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-side-panel | SidePanelComponent | src/app/components/newcomponents/right-menu/right-menu.component.ts | isOpen: boolean, mode: 'guide'\|'form'\|'details'\|'info'\|'timeline', formStyle: boolean, timeline: TimelineEvent[]\|null, timelineLoading: boolean, timelineError: boolean, details: any, detailsHeading: string, detailsIntro: string, page: 'stores'\|'dashboard'\|'revenue'\|'clips'\|'music'\|'video'\|'languages'\|'marketingInsights', type: 'artist'\|'contributor', editArtist: ArtistEntry\|null, editIndex: number, existingContributorRoles: string[], existingArtists: ArtistEntry[], nameOnly: boolean | closed: void, artistSaved: {artist, index}, artistDeleted: number | `[panelIntro]`, default | The app's slide-in right panel: guide/help, details, timeline, artist/contributor add-edit form, or any projected content |
| app-right-menu | RightMenuComponent | src/app/shared/common/right-menu/right-menu.component.ts | state: any | closeState: any | - | Older right slide-out menu/panel with a close button |
| app-delete-confirmation | DeleteConfirmationComponent | src/app/components/table/templates/delete-confirmation/delete-confirmation.component.ts | deleteConfirmRowId: number\|null, isDeleting: boolean, data: any | confirmDelete: any, cancelDelete: void | - | Inline "Yes/No" delete confirm shown in a table row (artist rows) |
| app-opportunity-popover | OpportunityPopoverComponent | src/app/components/table/templates/opportunity-popover/opportunity-popover.component.ts | score: number\|null, level: string\|null, levelClass: string, inPanel: boolean, methodologyOpen: boolean, breakdown (setter): OpportunityBreakdown\|null | methodologyOpenChange: boolean | - | Popover explaining an opportunity score (factors, formula, methodology) |
| app-credit-buy-modal | CreditBuyModalComponent | src/app/users/brands/credit-buy/credit-buy-modal.component.ts | - | closed: void | - | Brands "Buy credits" modal (credits/rupees tabs, live conversion, quick-pick chips). Single feature |
| app-platform-permission-modal | PermissionModalComponent | src/app/users/settings/platform-connection/permission-modal/permission-modal.component.ts | platform: ClipPlatform\|null | proceed: void, cancel: void | - | Proceed/cancel permission modal before connecting a social platform. Single feature |
| app-ce-dialogs | ClipsEditorDialogsComponent | src/app/users/clips/video/editor/page/ce-dialogs.component.ts | host (required): ClipsEditorBase | - | - | Clips editor "Add your audio" chooser, "Choose your Cut" panel and audio picker. Drives its host page. Used in clips and Detials-page |

## Form fields

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-input-field | InputFieldComponent | src/app/components/newcomponents/form-fields/input-field/input-field.component.ts | +Base; control (setter): AbstractControl; type: InputFieldType; text: placeholder, autocomplete, maxlength, spellcheck, readonly, trim, inputClass, inputStyle, prefixSymbol, prefixStyle, suffixIconSrc, suffixIconAlt, loaderId, loaderStyle; textarea: rows, autoResize, showCounter, textareaClass, textareaStyle; select: options: SelectOption[], optionsTpl, showNoneOption, noneOptionLabel, placeholderSelected, nameAttr, selectClass, selectStyle, showArrow, arrowSrc, dropdown, searchable, searchPlaceholder, maxVisibleChips, showChips, disabled; date: min, max, displayValue, mirrorClass, showIcon, iconSrc, controlStyle; checkbox: checkboxText, hint; layout: 'row'\|'column' | modelChange, changed: Event, inputEvent: Event, blurred, focused: FocusEvent, clicked: MouseEvent, selectionChange: (string\|number)[] | - | One field that switches type and passes through to the text/textarea/select/multi/date/checkbox/radio field |
| app-text-field | TextFieldComponent | .../form-fields/text-field/text-field.component.ts | +Base; type, placeholder, autocomplete, maxlength: number\|null, spellcheck, readonly, trim, inputClass, inputStyle, prefixSymbol, prefixStyle, suffixIconSrc, suffixIconAlt, loaderId, loaderStyle | modelChange, changed, inputEvent, blurred, focused, clicked | - | Floating-label text input |
| app-textarea-field | TextareaFieldComponent | .../form-fields/textarea-field/textarea-field.component.ts | +Base; placeholder, rows: number, maxlength, readonly, autoResize, showCounter, textareaClass, textareaStyle | modelChange, changed, blurred, focused | - | Textarea with optional auto-resize and character counter |
| app-select-field | SelectFieldComponent | .../form-fields/select-field/select-field.component.ts | +Base; options: SelectOption[], optionsTpl, placeholder, showNoneOption, noneOptionLabel, placeholderSelected, nameAttr, selectClass, selectStyle, showArrow, arrowSrc, dropdown: boolean, searchable, searchPlaceholder | modelChange, changed, blurred, focused | - | Single-select dropdown (custom dropdown or native), optionally searchable |
| app-multi-select-field | MultiSelectFieldComponent | .../form-fields/multi-select-field/multi-select-field.component.ts | +Base; options: SelectOption[], placeholder, searchPlaceholder, searchable (true), maxVisibleChips, showChips, showNames, disabled | selectionChange: (string\|number)[] | - | Searchable multi-select dropdown with chips |
| app-chip-select-field | ChipSelectFieldComponent | .../form-fields/chip-select-field/chip-select-field.component.ts | +Base; options: SelectOption[], hint, disabled, selectAllOnHint | selectionChange: (string\|number)[] | - | Multi-select as toggle chips |
| app-checkbox-field | CheckboxFieldComponent | .../form-fields/checkbox-field/checkbox-field.component.ts | +Base; appearance: 'checkbox'\|'toggle', text, hint, disabled | modelChange: boolean, changed: Event | - | Checkbox or toggle switch |
| app-radio-field | RadioFieldComponent | .../form-fields/radio-field/radio-field.component.ts | +Base; options: SelectOption[], layout: 'row'\|'column', disabled, groupClass | modelChange, changed | - | Radio group |
| app-date-field | DateFieldComponent | .../form-fields/date-field/date-field.component.ts | +Base; mode: 'date'\|'time', min, max, displayValue (setter), mirrorClass, placeholder (setter, default "Choose a date"), iconSrc, showIcon, controlStyle | modelChange, changed, blurred, focused | - | Date or time input with a formatted mirror display |
| app-field-wrapper | FieldWrapperComponent | .../form-fields/field-wrapper/field-wrapper.component.ts | fieldId, wrapperNgClass, wrapperClass, wrapperStyle, label, labelTpl, labelClass, labelStyle, required, showLabel, controlTpl, errorText, errorTpl, errorClass, errorStyle, errorRawTpl, helpText, helpTpl, helpBeforeError, extraTpl, rowClass | - | default | Label + control + help + error shell that every field uses. Can wrap any projected control |
| app-form-section | FormSectionComponent | .../form-fields/form-section/form-section.component.ts | title, titleClass, headingLevel: 'h1'\|'h2', description, descriptionClass, sectionClass, sectionStyle, divider: boolean | - | `[sectionErrors]`, default | Form section with title, intro, optional divider and error slot |
| app-form-actions | FormActionsComponent | .../form-fields/form-actions/form-actions.component.ts | actions: FormAction[], rowClass, rowStyle | action: string | - | Row of form buttons (Save/Cancel...) emitting the action id |
| app-datetime-picker | DatetimePickerComponent | src/app/components/newcomponents/datetime-picker/datetime-picker.component.ts | label, minDate?, value?, error: boolean, errorMessage?, dateOnly: boolean, maxDate?, placeholder?, labelStyle? | dateTimeChange: string | - | Date + time picker (or date only) |
| app-calendar | CalendarComponent | src/app/components/calendar/calendar.component.ts | - | customDate: any | - | Material date-range picker button with Cancel/Apply (uses `example-header` ExampleHeader as its custom header) |
| app-radio-clips | RadioClipsComponent | src/app/components/newcomponents/radio-clips/radio-clips.component.ts | currentStepIndex: number, data: any, radioGroupName: any, selectedOption: string | optionSelected: string | - | Two-option radio block with header/intro (clips steps) |
| app-selectable-card-group | SelectableCardGroupComponent | src/app/components/newcomponents/selectable-card-group/selectable-card-group.component.ts | config: SelectCardGroupConfig, coverTypeError: boolean, accordionTemplates: {[id]: TemplateRef}, trailingTemplate, expandedIds: string[]\|null, selectOnLabelOnly, bodyTemplate, keyboardNav | cardClick: CardOption, selectionChange: CardOption[], valueChange: string\|string[] | - | Radio/checkbox card list with optional accordion bodies |
| app-upload-caption | UploadCaptionComponent | src/app/components/newcomponents/upload-caption/upload-caption.component.ts | currentStepIndex: number, captionError: boolean, data: any, initialCaption: string | captionChanged: string | - | Caption textarea step for clip uploads |
| app-search | SearchComponent | src/app/components/search/search.component.ts | artistSearch, noLabelFilter, setSearchData, placeholder, helpText, showSearchBtn, disableSuggestions, popitSuggest, searchType, labelIds, labelUlid | action, clear, searchBtnClick: string, videoAction, userAction | - | Global search box with suggestions (artists/assets/users) |
| app-analytic-search | AnalyticSearchComponent | src/app/components/search/analytic-search/analytic-search.component.ts | subFilter: 'label'\|'artist'\|'asset'\|'dsp'\|'product', labelIds | selected: {type, id, name} | - | Analytics filter search |
| app-popit-smart-search-bar | PopitSmartSearchBarComponent | src/app/users/popit/smart-search-bar/popit-smart-search-bar.component.ts | value, prompt, maxLength: number\|null | searchSubmit: string, clear: void | - | Large free-text "smart" search bar. Used in popit and spark |

## Dropdowns and menus

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-menus | MenusComponent | src/app/components/newcomponents/menus/menus.component.ts | header: any | - | - | Main left side navigation (new menu, limited-access handling) |
| app-cms-header | CmsHeaderComponent | src/app/shared/common/cms-header/cms-header.component.ts | header: any | - | - | Left side navigation for the CMS menu set |
| app-clip-actions-menu-template | ClipActionsMenuTemplateComponent | src/app/components/table/templates/clip-actions-menu-template/clip-actions-menu-template.component.ts | data, hasFailedPlatforms: boolean, menuActions: {label, icon?, iconActive?, iconFilter?, className?, onClick, isVisible?, isDisabled?...}[] | retryFailed: any | - | Kebab/actions dropdown for a table row (Material menu) |

(`app-playback-speed-control` is a pop-up menu too. It is listed under Players. `app-select-field` and `app-multi-select-field` are the form dropdowns.)

## Tabs and navigation

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-tab-nav | TabNavComponent | src/app/components/newcomponents/tab-nav/tab-nav.component.ts | tabs: TabNavItem[], activeId, ariaLabel, navClass, tabClass, activeClass | tabChange: TabNavItem | - | Generic presentational tab bar |
| app-tabs | TabsComponent | src/app/components/newcomponents/tabs/tabs.component.ts | tabArray: any | - | - | Store tabs page that renders app-product-details per tab |
| app-clips-tabs | ClipsTabsComponent | src/app/components/newcomponents/clips-tabs/clips-tabs.component.ts | tabArray: {label,key,slug,disabled?}[], platformData, thumbnailUrl, textFields, textValues, hideOptions, privacyData, youtubeChannels: any[], selectedChannelId, channelError, selectionError, platformAccounts, selectedAccountIds | tabSettingChanged, tabTextChanged, privacyChanged, channelChange: string, accountChange | - | Per-platform tabs for clip publish settings |
| app-breadcrumbs | BreadcrumbsComponent | src/app/components/newcomponents/breadcrumbs/breadcrumbs.component.ts | items: BreadcrumbItem[] | - | - | Breadcrumb trail |

## Headers, footers and titles

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-heading | HeadingComponent | src/app/components/newcomponents/heading/heading.component.ts | heading: string | - | - | Section heading |
| app-label | LabelComponent | src/app/components/newcomponents/label/label.component.ts | label: string | - | - | Small label text |
| app-title | TitleComponent | src/app/shared/common/title/title.component.ts | heading: string, currency: boolean, value: string, decimalValue: number | - | - | Heading + big value (optionally currency) |
| app-iconheader | IconheaderComponent | src/app/shared/common/iconheader/iconheader.component.ts | header: any, showMobileRestriction, signinMode, hideLeftNav | - | - | App top header (logo, user, nav) |
| app-icontopnav | IcontopnavComponent | src/app/shared/common/icontopnav/icontopnav.component.ts | - | - | - | Public top nav (logo + Sign in) |
| app-logoheader | LogoheaderComponent | src/app/shared/common/logoheader/logoheader.component.ts | - | - | - | Logo-only header |
| app-iconfooter | IconfooterComponent | src/app/shared/common/iconfooter/iconfooter.component.ts | - | - | - | Copyright footer |

## Step progress

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-step-progress-bar | StepProgressBarComponent | src/app/components/newcomponents/step-progress-bar/step-progress-bar.component.ts | currentStepIndex: number, stepFiveData, finalStep: boolean, progressBarData, breadcrumb: {label,route,current?,currentRoute?}\|null, showClose, alwaysShowHeader, badgeLabel, badgeClass, headerClose, songDetails: {productType, createdAt, status?, code?, ulid?}\|null, hideSteps, introWidth, customHeader | stepChanged: number, onClose: void | `[stepBarHeader]` | Multi-step flow header (steps, breadcrumb, badge, close) |
| app-selectable-table | SelectableTableComponent | src/app/components/newcomponents/selectable-table/selectable-table.component.ts | currentStepIndex: number | - | - | Step-0 store checkbox grid (demo/step content) |
| app-steps1a | Steps1aComponent | src/app/amplify/common/steps1a/steps1a.component.ts | - | - | - | Amplify release-flow step 1a (album state, missing fields) |
| app-step-error | StepErrorComponent | src/app/amplify/common/step-error/step-error.component.ts | - | - | - | Amplify step "missing fields" error ("Continue and fix later" / "Fix now") |

## Status messages and empty states

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-inline-status-message | InlineStatusMessageComponent | src/app/shared/common/inline-status-message/inline-status-message.component.ts | message: string, visible: boolean | close: void | - | Inline success message with tick and close (the app's toast equivalent) |
| app-not-found | NotFoundComponent | src/app/shared/common/not-found/not-found.component.ts | - | - | - | 404 page |
| app-thank-you | ThankYouComponent | src/app/shared/common/thank-you/thank-you.component.ts | - | - | - | Confirmation / thank-you page (message + button from state) |
| app-iconhider | IconhiderComponent | src/app/shared/common/iconhider/iconhider.component.ts | - | - | - | "Cannot be viewed on a mobile device" notice |
| app-status-template | StatusTemplateComponent | src/app/components/table/templates/status-template/status-template.component.ts | status: StatusKey, scheduledDate: string\|null | - | - | Status pill (pending, live, scheduled...) |
| app-status-store-template | StatusStoreTemplateComponent | .../templates/status-store-template/status-store-template.component.ts | status: string | - | - | Store delivery status pill |
| app-platform-status-dots-template | PlatformStatusDotsTemplateComponent | .../templates/platform-status-dots-template/platform-status-dots-template.component.ts | dots: PlatformDot[], inline: boolean | - | - | Per-platform status dots |
| app-text-with-color-status-template | TextWithColorStatusTemplateComponent | .../templates/text-with-color-status-template/text-with-color-status-template.component.ts | title: string | - | - | Coloured status text |
| app-empty-column-template | EmptyColumnTemplateComponent | .../templates/empty-column-template/empty-column-template.component.ts | - | - | - | Empty table cell placeholder |

## Players and audio

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-player-bar | PlayerBarComponent | src/app/shared/common/player-bar/player-bar.component.ts | - (state in TrackPlaybackService: playInBar/seekBar/closeBar) | - | - | The app's single fixed-bottom "now playing" bar |
| app-volume-control | VolumeControlComponent | src/app/shared/common/volume-control/volume-control.component.ts | alwaysVisible: boolean, value: number\|null, disabled: boolean | valueChange: number, muteToggle: void | - | Mute + volume slider (AudioVolumeService, or a host-supplied value) |
| app-playback-speed-control | PlaybackSpeedControlComponent | src/app/shared/common/playback-speed-control/playback-speed-control.component.ts | - (AudioVolumeService) | - | - | 1x-3x playback-speed pop-up menu |
| app-play-chip | PlayChipComponent | src/app/components/newcomponents/play-chip/play-chip.component.ts | mode: 'listen'\|'watch', showPlay, isLoading, isPlaying | play: void | default | Listen/Watch chip with play/loading/playing state |
| app-waveform-region | WaveformRegionComponent | src/app/users/popit-detail/components/sd-cut-editor/waveform-region.component.ts | audioUrl: string\|null, initialStartMs, initialEndMs, peaks: number[]\|null | ready: number, rangeChange: {startMs,endMs}, loadError, loadingProgress: number, playingChange: boolean | - | Audio waveform with a draggable selection region (popit cut editor, single feature) |
| app-audio-waveform | AudioWaveformComponent | src/app/components/newcomponents/audio-waveform/audio-waveform.component.ts | src: string, progress: 0-100, duration: seconds, disabled: boolean, label: string, boxes: boolean (left out = normal wave), color: 'green' (default) \| 'pink', playhead: boolean (default hidden) | seek: 0-1, togglePlay: void, durationFound: seconds | - | A track's waveform with its real levels, as the Clips wave (default) or small boxes (boxes) (Clips' extractPeaks; AudioPeaksService: Cloud Storage or our API only, cached) with the played part filled, playhead, hover preview with time, click / drag to seek and a keyboard slider. No audio of its own: the host plays it (app-audio-card through TrackPlaybackService.toggle) |
| app-audio-card | AudioCardComponent | src/app/components/newcomponents/audio-card/audio-card.component.ts | heading, kind: 'voice'\|'music', choice: AudioChoice\|null, emptyText | - | - | Voiceover / Music card; plays its track in the card (TrackPlaybackService.toggle, no bottom bar) with app-audio-waveform and the time |
| app-yt-upload-preview-card | YtUploadPreviewCardComponent | src/app/users/youtube-upload/yt-upload-preview-card/yt-upload-preview-card.component.ts | tracks: YtPreviewTrack[], activeTrackId | metadata: {durationSec, resolution}, playable: boolean | - | Video preview card for YouTube upload (single feature) |
| app-clip-video-editor | ClipVideoEditorComponent | src/app/users/clips/video/editor/clip-video-editor.component.ts | clipId, mergeError, draft: ClipVideoDraft, audioSource, trimPlaybackEnabled (setter), freezeDuration, videoFile, zoom (setter), zoomMax, multiAudio, multiVideo, uploadsInProgress, allowAddVideo, allowAddAudio, allowReplace, videoLabel, sequencePreviewEls (setter), externalPreviewEl (setter) | zoomChange, playToggle, goToReview, editStarted, bufferingChange, renderingChange, addAudio, replaceAudio, replaceSource, textPanelOpenRequest, timelineInfo, textState | - | Clip video timeline editor. Used in clips and Detials-page |

## Images and video thumbnails

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-video-thumbnail | VideoThumbnailComponent | src/app/components/newcomponents/video-thumbnail/video-thumbnail.component.ts | videoFile: File\|null, videoUrl, initialFrameTime: number, savedPreviewUrl | frameSelected: {dataUrl, timeSeconds} | - | Pick a frame from a video as its thumbnail |
| app-clip-safe-zone-overlay | ClipSafeZoneOverlayComponent | src/app/users/clips/video/editor/clip-safe-zone-overlay.component.ts | spec: SafeZoneSpec\|null, frameWidth, frameHeight | - | - | Platform safe-zone overlay on a video frame |
| app-clip-text-overlay-layer | ClipTextOverlayLayerComponent | src/app/users/clips/video/editor/clip-text-overlay-layer.component.ts | overlays: TextOverlay[], currentMs, frameWidth, frameHeight, selectedId, editable, keepOutZones: ZoneRect[], playing, clock: (() => number)\|null | textSelect, textMoveStart, textMove, textMoveEnd, textResizeStart, textResize, textResizeEnd, textEdit | - | Draggable/resizable text overlays on a video |
| app-title-youtube-component | TitleYoutubeComponentComponent | .../templates/title-youtube-component/title-youtube-component.component.ts | title, image?, channel_name?, clickable?, isStatus?, isShowMore, showPlay | playClick: MouseEvent | - | Table cell: video thumbnail + title + channel |
| app-icon-with-title-template | IconWithTitleTemplateComponent | .../templates/icon-with-title-template/icon-with-title-template.component.ts | title, subtitle?, image?, parent_id?, video_id?, imgNeed: boolean, url, contentType? | navigate: string | - | Table cell: artwork image + title/subtitle link |
| app-title-store-img-link-template | TitleStoreImgLinkTemplateComponent | .../templates/title-store-img-link-template/title-store-img-link-template.component.ts | title, subtitle?, hover?, isSelected?, fugaCheck?, fugaId?, dspLink?, isStoreLink? | - | - | Table cell: store logo + title link |

## Tables, lists and charts

### Tables and list blocks

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-common-table | CommonTableComponent | src/app/components/newcomponents/common-table/common-table.component.ts | table_config, layoutFixed, table_data: any[], pagePerCount, totalPage, tableClass, subHeading, intro, disclaimer, actionButton, isArtistDeleteEnabled, isDeleting, disableAction, withChart, trackCountDetails, currentActiveSortField, currentActiveSortDirection, deleteConfirmRowId, stickyHeader, headerHided, headerAlignBottom, disableSorting, firstColWidth, isLoading, pageReset, currentPage | onDeleteRequested, onToggleChanged, helpIconClickedStore, onTabelPageChanged: number, onTableSortChanged, onFoundeeTableClick, onStoreDspTableClick, onTerritoryTableClick, onConfirmDelete, onCancelDelete | - | Main config-driven data table (Material table/sort/paginator, cell templates, delete confirm, page loader) |
| app-accordion-table | AccordionTableComponent | src/app/components/newcomponents/accordion-table/accordion-table.component.ts | subHeading, intro, columns, childColumns_config, data, variant: 'classic'\|'store'\|'sortable-label', viewMoreButton, defaultExpanded, isLoading, disableSorting, defaultSortField, defaultSortDir, firstColWidth, childLayout: 'flex'\|'grid'\|'textarea', checkboxField, showSelectAll, selectAllLabel, hidePanelLabel, rowCheckboxField, textareaField, textareaRows, textareaMaxlength, autoRowHeight, useCellTemplates, serverSideSort, enablePagination, totalPages, currentPage, lazyChildren, loadingChildrenFor, childEmptyText, childDetailTemplate: TemplateRef\|null, childExpandable | pageChanged, panelToggled, childToggled, actionClicked, rowClicked: string, sortChanged, selectAllChanged | - | Expandable-row table (rows with child breakdowns) |
| app-newtable | NewTableComponent | src/app/components/newcomponents/table/table.component.ts | config: any, data: any[], subHeading, intro | - | - | Simple config-driven table |
| app-table | TableComponent | src/app/components/table/table.component.ts | config, data, pagePerCount, totalPage, currentActiveSortField, stickyHeader | helpIconClicked, onPageChanged, onSortChanged | - | Older config-driven table |
| app-table-with-chart | TableWithChartComponent | src/app/components/newcomponents/table-with-chart/table-with-chart.component.ts | data, pagePerCount, totalPage, currentPage | onTabelPageChanged: number | - | Table + chart section |
| app-table-listing | TableListingComponent | src/app/shared/common/table-listing/table-listing.component.ts | - | - | - | Older stores list/table page (back link, title) |
| app-tile | TileComponent | src/app/components/newcomponents/tile/tile.component.ts | tiles, subHeading, intro, guid, columns: number, linkMap?, newTabSet?, summaryLine, statusCounts?, showPlay, compact, fadeIn | guideClicked, playClicked | - | KPI/stat tiles grid |
| app-leaderboard | LeaderboardComponent | src/app/components/newcomponents/leaderboard/leaderboard.component.ts | data, videoPreviewUrl, coverPreviewUrl | - | - | Ranked list with Edit link and media preview |
| app-list | ListComponent | src/app/components/newcomponents/list/list.component.ts | data | - | - | Summary key/value list with Edit link |
| app-unorderlist | UnorderlistComponent | src/app/components/newcomponents/unorderlist/unorderlist.component.ts | data, showEdit | - | - | Bulleted list block with Edit link |
| app-product-details | ProductDetailsComponent | src/app/users/product-details/product-details.component.ts | apidata, guid, accordionLoading, loadingSectionKey, accorFirstColWidth, commonFirstColWidth, alignColumn, disableSorting, currentActiveSortField, currentActiveSortDirection, pageReset, currentPage, statusCounts | requestFallbackDelete, sortChanged, openGuide, pageChanged | - | API-driven page-section renderer (tiles/tables/charts/lists from `apidata`). Used in about 20 feature folders |
| app-stores-details | StoresDetailsComponent | src/app/users/reports/stores-details/stores-details.component.ts | - | - | - | Store details page with breadcrumbs. Used in reports, music, Detials-page, users/common |
| app-mi-similar-songs | MiSimilarSongsComponent | src/app/users/Detials-page/mi-similar-songs/mi-similar-songs.component.ts | trackId, releaseId, trackIds, showHeading, spaced, prefetched$: Observable | loaded: number | - | "Similar songs" section. Used in Detials-page and music |
| app-sd-similar-songs | SdSimilarSongsComponent | src/app/users/popit-detail/components/sd-similar-songs/sd-similar-songs.component.ts | tracks: PopItSimilarTrack[], showHeading, linkFor | play: PopItSimilarTrack | - | Similar-songs list (popit-detail, Detials-page) |
| app-view-all | ViewAllComponent | src/app/components/analytics/view-all/view-all.component.ts | - | - | - | Generic "View all" page (full table + chart) |
| app-common-detail-component | CommonDetailComponentComponent | src/app/components/analytics/common-detail-component/common-detail-component.component.ts | - | - | - | Generic analytics detail page (breadcrumb + header + sections) |
| app-country-analytics | CountryAnalyticsComponent | src/app/components/analytics/country-analytics/country-analytics.component.ts | - | - | - | Generic state-wise heat-map page |

### Charts

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-new-chart | NewChartComponent | src/app/components/newcomponents/new-chart/new-chart.component.ts | chartMode: 'donut'\|'area'\|'line'\|'bar', series: number[], labels: string[], chartSeries: ApexAxisChartSeries, chartCategories, subHeading: string\|string[], chartColors: string[] (transform), chartHeight, xAxisTitle?, yAxisTitle, valueDecimals, compact, highlightIndex, barTooltips | - | `[chartActions]` | Main ApexCharts wrapper |
| app-metric-chart | MetricChartComponent | src/app/components/newcomponents/metric-chart/metric-chart.component.ts | metrics: ChartMetric[], defaultMetric?, categories, chartMode: 'area'\|'line'\|'bar', xAxisTitle | - | - | Chart with metric switcher |
| app-chart | MyChartComponent | src/app/components/chart/chart.component.ts | detailPageAsset, detailPageDsp, YoutubeData, YoutubeDataDetail, StoreDataDetail, DashboardData, useExternalData, externalCategories, externalSeries, isVideo, isStoreGraph, labelId | - | - | Older self-fetching line/area chart |
| app-donut-chart | DonutChartComponent | src/app/components/chart/donut-chart/donut-chart.component.ts | series: number[], labels: string[] | - | - | Donut chart |
| app-heat-map | HeatMapComponent | src/app/components/heat-map/heat-map.component.ts | mapData: any[], sinceLabel | - | - | Geographic heat map |
| app-sparkline-template | SparklineTemplateComponent | src/app/components/table/templates/sparkline-template/sparkline-template.component.ts | data: number[]\|null, width: number\|'fill' | - | - | Table-cell sparkline |

### Table cell templates (src/app/components/table/templates/*, used by the config-driven tables)

| selector | class | inputs | outputs | purpose |
|---|---|---|---|---|
| app-artist-link-template | ArtistLinkTemplateComponent | title, data | - | Artist name link |
| app-change-percent-template | ChangePercentTemplateComponent | value: number\|null | - | +/- % change |
| app-colorbox-template | ColorboxTemplateComponent | value: string | - | Colour swatch |
| app-currency-template | CurrencyTemplateComponent | value: number, currency ('INR') | - | Currency value |
| app-date-template | DateTemplateComponent | original_release_date?: Date, format ('d MMM yyyy') | - | Formatted date |
| app-dsp-stream-template | DspStreamTemplateComponent | title, column, value? | - | DSP streams value |
| app-format-channel-linkable-template | FormatChannelLinkableTemplateComponent | title, data | titleClicked | Clickable channel name |
| app-format-channel-template | FormatChannelTemplateComponent | title | - | Channel name |
| app-format-template | FormatTemplateComponent | Num: number | - | Formatted number |
| app-link-template | LinkTemplateComponent | title, subtitle?, subtitleDots?, hover?, isLink?, fugaCheck?, fugaId?, isReleaseLink?, isMetricLink?, isDspLink?, releaseLink?, metricLink?, dspLink?, viewerDot?, titleClickable, ellipsis, showPlay, element | titleClick, onFoundeeClick, onStoreClick, playClick | Title/subtitle link cell (with optional play) |
| app-manage-action-album-template | ManageActionAlbumTemplateComponent | manage: {icon,onClick}[], data | - | Album row action icons |
| app-manage-action-template | ManageActionTemplateComponent | manage, data, deleteConfirmRowId, isDeleting | confirmDelete, cancelDelete | Row action icons with inline delete confirm |
| app-manage-track-action-template | ManageTrackActionTemplateComponent | manage: any[], data | deleteClicked | Track row actions |
| app-manage-upload-action-template | ManageUploadActionTemplateComponent | manage, order?, data, isVisible? | - | Upload row actions |
| app-number-template | NumberTemplateComponent | data, isHelp? | - | Number |
| app-number-with-streams-change | NumberWithStreamsChangeComponent | data, isHelp?, value, normalPercent? | - | Number + change |
| app-number-with-streams-format | NumberWithStreamsFormatComponent | data, isHelp?, value, normalPercent? | - | Formatted streams |
| app-opportunity-template | OpportunityTemplateComponent | score, level, pill, levelOnly, breakdown | - | Opportunity score cell (opens popover) |
| app-popit-download-template | PopItDownloadTemplateComponent | element, action, label ('Download'), isVisible? | - | Download button cell |
| app-popit-track-template | PopItTrackTemplateComponent | title, element, action, titleAction? | - | PopIt track cell |
| app-row-header | RowHeaderComponent | title, subtitle?, hover?, isSelected?, fugaCheck?, fugaId?, dspLink?, isStoreLink?, url, data? | navigate: string | Row header link cell |
| app-stream-change-template | StreamChangeTemplateComponent | value, normalPercent? | - | Streams change |
| app-sublabel-currency-template | SublabelCurrencyTemplateComponent | value, currency, hover?, isHelp? | titleClicked, helpClicked | Currency with sublabel |
| app-sublabel-template | SublabelTemplateComponent | title, subtitle?, hover?, isSelected?, isHelp?, isHypenLabel?, isLabelCount?, needHypen?, url | navigate, titleClicked, helpClicked | Title + sublabel |
| app-territory-link-template | TerritoryLinkTemplateComponent | title, hover?, isLink?, element | - | Territory link |
| app-territory-template | TerritoryTemplateComponent | title, column, value? | - | Territory |
| app-text-template | TextTemplateComponent | title, column, value?, isSpace?, allowWrap, viewerDot?, ellipsis, tooltip? | - | Plain text cell (with optional tooltip) |
| app-title-with-align-template | TitleWithAlignTemplateComponent | title, subtitle?, hover? | - | Aligned title |
| app-title-with-progress-template | TitleWithProgressTemplateComponent | title, subtitle?, hover?, isSelected?, fugaCheck?, fugaId?, progress? | - | Title + progress bar |
| app-title-without-img-template | TitleWithoutImgTemplateComponent | title, subtitle?, hover?, isSelected?, fugaCheck?, fugaId?, value?, viewerDot? | - | Title without image |

(These other cell templates are listed in the sections above: delete-confirmation, opportunity-popover, status, status-store, platform-status-dots, text-with-color-status, empty-column, sparkline, clip-actions-menu, icon-with-title, title-store-img-link, title-youtube.)

## Other

| selector | class | file | inputs | outputs | proj | purpose |
|---|---|---|---|---|---|---|
| app-upload-clips | UploadClipsComponent | src/app/components/newcomponents/upload-clips/upload-clips/upload-clips.component.ts | fileType: 'video'\|'image'\|'audio'\|'thumbnail'\|'imageWithAudio'\|'spreadsheet'\|'supportTicketFiles', errorData, videoType, showHeading, customUploadData, customBulletPoints, customAccept, youtubeFormats, refusalsToParent, multiMode, multiSelect, listHeading, hideDropzone, fileCount, dropzoneLabel, clickText, dropText, stackedText, hideBulletPoints, initialVideoFileName/FileSize/AspectRatio/Resolution/DurationSec, initialImageFileName, videoMeta, uploadProgress, externalProgress, hideProgress, realProgress, allowMultipleVideos, externalFileName, previewFiles, cancelAllFn, onDeleteClip, isDeleting, downloadUrl, audioPreviewUrl, customFileSpecs, disabled, clickOverride, replaceMode, validationErrors, currentStepIndex, data | videoFileSelected, videoRefused, videoFileRemoved, imageFileSelected, audioFileSelected, spreadsheetFileSelected, multiFilesSelected, additionalVideosSelected, uploadCompleted, replaceRequested | - | Main drag-and-drop file upload (video/image/audio/spreadsheet) with progress and preview |
| app-multi-upload-clips | MultiUploadClipsComponent | src/app/components/newcomponents/multi-upload-clips/multi-upload-clips.component.ts | fileType, videoType, customUploadData, showHeading, currentStepIndex, data, initialVideo*, initialImageFileName, videoMeta, uploadProgress, multiMode, customAccept, fileCount, externalProgress, externalFileName, previewFiles, cancelAllFn | videoFileSelected, videoFileRemoved, imageFileSelected, audioFileSelected, multiFilesSelected | - | Multi-file variant of the uploader |
| app-common | CommonComponent | src/app/users/common/common.component.ts | - | - | - | Route host that renders song/stores/table/allstores/allearners views by `renderComponent` |
| app-components | ComponentsComponent | src/app/users/components/components.component.ts | - | - | - | In-app component gallery index |
| app-component-details | ComponentDetailsComponent | src/app/users/components/component-details/component-details.component.ts | - | - | - | Gallery detail page that renders one shared component (step bar, tabs, table...) |


---

# Part 2. Directives, pipes, services, utils and models


Branch read: `feature/brands-storyboard-api`. Read-only.
Not covered here (this is the code being compared): `src/app/users/brands/brand-storyboard/**`, `src/app/shared/scenes/**`, `src/app/shared/directives/**`, `src/app/shared/utils/time-format.util.ts`.
All paths are relative to the repo root.

---

## 1. Directives

### 1a. `*.directive.ts` files and `@Directive` classes

| Name / selector | File | Inputs / outputs | Purpose | Usage |
|---|---|---|---|---|
| `FadeInOnScrollDirective` `[appFadeInOnScroll]` | src/app/fade-in-on-scroll.directive.ts | In: `fadeOffset: string = '50px'`, `fadeDuration: string = '0.8s'`, `loading: any`. Out: `fadeInStarted: EventEmitter<void>` | IntersectionObserver fade-up on first view. While `loading` is true it hides the host. When `loading` turns true again it scrolls the host into view. Disconnects the observer on destroy. | about 18 template uses |
| `EditorTipDirective` `[ceTip]` (standalone) | src/app/users/clips/video/editor/editor-tip.directive.ts | In: `ceTip: string \| null \| undefined` (setter). Host: `[attr.data-ce-tip]` | Instant tooltip used in place of `title`. Shows on hover or keyboard focus. The tip is put on `<body>` with fixed position, flips above when there is no room below, and hides on scroll, Escape or pointerdown. Listeners run outside NgZone. Styles: `.ce-tip` in global styles.scss. | about 57 template uses, Clips editor only |
| `TrimInputDirective` `[trimInput]` (declared inside a file named `.service.ts`) | src/app/shared/trim-input.service.ts | none (HostListeners: blur, keydown.enter, input, paste) | Trims input on blur and Enter, `trimStart` while typing, trims pasted text and re-dispatches `input`. Leaves a `console.log` in `onPaste`. | 7 TS references |
| `BaseControlField` (abstract `@Directive()`) | src/app/components/newcomponents/form-fields/base-control-field.ts | In: `controlName`, `group?: FormGroup`, `wrapperNgClass`, `wrapperClass`, `wrapperStyle`, `label`, `labelTpl`, `labelClass`, `labelStyle`, `required`, `errorText`, `errorTpl`, `errorClass`, `errorStyle`, `errorRawTpl`, `helpText`, `helpTpl`, `helpBeforeError`, `fieldId`, `extraTpl`, `rowClass` | Base class for every `app-*-field` form control. Resolves the control from `group` or the enclosing `ControlContainer`. | base of the form-fields family |
| `ClipsEditorBase` (abstract `@Directive()`) | src/app/users/clips/video/editor/page/clips-editor-base.ts | abstract `el`, `api`, `cdr`, `playback: TrackPlaybackService`, and more | Shared logic for the Clips editor pages, including time formatting (`formatPreviewTime`, `fmtMs`, `fmtClock`). Specific to Clips. | Clips editor |

No other `@Directive` exists in `src/app` outside the excluded folders.

### 1b. Inputs on shared form-field components that act like directives
Folder: `src/app/components/newcomponents/form-fields/` (barrel `index.ts`, `form-fields.ts`, `form-field.types.ts`).

| Component | Directive-like inputs |
|---|---|
| `app-textarea-field` (`TextareaFieldComponent`, textarea-field/textarea-field.component.ts) | `autoResize = false`: sets height to `scrollHeight` after view init and on every input. `showCounter = false`: shows `used / max` and needs `maxlength`. Also `rows = 4`, `maxlength`, `readonly`, `placeholder`, `textareaClass`, `textareaStyle`. Out: `modelChange`, `changed`, `blurred`, `focused`. |
| `app-input-field` (input-field/input-field.component.ts) | A facade that switches on `type`. It has `trim = false` (trim behaviour as an input, not a directive), `autoResize`, `showCounter`, `rows`, `textareaClass/Style`, `prefixSymbol`, `suffixIconSrc`, `loaderId`, `maxlength`, `spellcheck`, `readonly`, select options (`options`, `searchable`, `maxVisibleChips`, `showChips`, `dropdown`), date `min`/`max` |
| `app-date-field` | `mode: 'date' \| 'time'`, `min`, `max`, `showIcon`, `iconSrc`, `mirrorClass`, `controlStyle` |
| `app-checkbox-field` | `appearance: 'checkbox' \| 'toggle'`, `text`, `hint`, `disabled` |
| `app-chip-select-field` | `options: SelectOption[]`, `hint`, `disabled`, `selectAllOnHint` |
| Others | `app-field-wrapper`, `app-form-actions` (`actions: FormAction[]`), `app-form-section` (`title`, `headingLevel`, `divider`), `app-multi-select-field`, `app-radio-field`, `app-select-field`, `app-text-field` |

---

## 2. Pipes

All in `src/app/shared/api/`. All are standalone except `iconDate`.

| Pipe name | Class / file | Signature | Purpose | Approx. uses |
|---|---|---|---|---|
| `ageLabelPipe` | `AgeLabelPipePipe` age-label-pipe.pipe.ts | `transform(value: string \| number): string` | Turns an age bucket into a label: `"60+"` becomes "Above 60", unknown becomes "Unknown" (calls `transformAgeLabel` in age.utils.ts) | 1 |
| `countryCodeFormat` | `CountryCodeFormatPipe` country-code-format.pipe.ts | `transform(value: string): string` | ISO country code to a name via the `countryCode` map (countrycode.utils.ts). Falls back to "Unknown". | 1 |
| `iconDate` (NOT standalone) | `DatePipe` date.pipe.ts | `transform(value: string): unknown` | Gives "1st Jan 2025" with an ordinal suffix. Throws `DOMException` on an invalid day. The class name `DatePipe` clashes with Angular's `DatePipe`. | about 7 |
| `formatDate` | `FormatDatePipe` format-date.pipe.ts | `transform(value: string): string` | `en-US` `{day:'numeric', month:'short', year:'numeric'}` gives "Jan 5, 2025", or "Invalid Date" | about 24 refs |
| `formatLabel` | `FormatLabelPipe` format-label.pipe.ts | `transform(value: string): string` | Changes `_`/`-` to spaces and applies Title Case. Special case: "Smart TV". | about 21 refs |
| `numberAbbr` | `NumberAbbrPipe` number-abbr.pipe.ts | `transform(value: number \| string): string` | 1234 gives "1.2K", then M and B. A trailing `.0` is removed. Values under 1000 are returned unchanged. | 1 |
| `removeLeadingZero` | `RemoveLeadingZeroPipe` remove-leading-zero.pipe.ts | `transform(value: any): string` | `parseFloat(value).toString()` ("007" gives "7") | 2 |
| `replaceText` | `ReplaceTextPipe` replace-text.pipe.ts | `transform(value: string, search: string, replaceWith: string): string` | Replaces the first occurrence (`String.replace`) | about 10 |
| `truncate` | `TruncatePipe` truncate.pipe.ts | `transform(value: number): number` | `Math.trunc` on a number. This is not text truncation; the word-limit version is commented out. | low |

**Angular built-in pipes in templates** (outside the excluded code): `| number` appears about 90 times in `.html` plus about 131 times in inline TS templates, about 221 in total. Common forms: bare `| number`, `number: ''`, `number : "1.1-1"`, `number:'1.2-2'`, and one `number:'1.2-2':'en-IN'`. `| currency` about 102, `| date` about 44, `| percent` 0. Brand credit dialogs use `{{ q.credits | number }}` (brand-step1/2 html, credit-buy-modal html).

---

## 3. Services

### 3a. API / HTTP

| Name | File | Key API | Purpose |
|---|---|---|---|
| `InterceptorInterceptor` (class-based `HttpInterceptor`, registered in app.config.ts through `HTTP_INTERCEPTORS` and `withInterceptorsFromDi()`) | src/app/interceptor.interceptor.ts | `intercept(req, next)` | Owns the `Authorization` header. It waits for the Firebase `authStateReady`, then `getIdToken()` (8 s safety timeout, then one forced refresh). With no token on a protected API it ends the session through `SessionService.endSession()` and returns `EMPTY`. On a 401 it force-refreshes once and retries with an `X-Auth-Retry` header, then logs out. It strips a stale Authorization header when there is no token. It sets the Sentry user, and reports errors through `httpErrorReport()` unless `SKIP_ERROR_REPORT` is set. Public paths include `/brands/creator-uploads`. |
| `SKIP_ERROR_REPORT` (`HttpContextToken<boolean>`, default false) | src/app/shared/api/http-context-tokens.ts | `new HttpContext().set(SKIP_ERROR_REPORT, true)` | Marks a request whose error is an expected answer (for example a 404 meaning "no"), so the interceptor does not send it to Sentry |
| `apiOrigin()` | src/app/shared/api-origin.util.ts | `apiOrigin(baseUrl = environment.baseUrl, pageOrigin = window.location.origin): string` | Origin of the API host (handles a relative `/api` in prod). Used to check where an OAuth popup's `postMessage` came from. |
| `CustomInterceptorService` | src/app/shared/api/custom-interceptor.service.ts | none (only a private `header()`; the body is commented out) | Dead stub. Not an interceptor. |
| `CommonServiceService` | src/app/shared/api/common-service.service.ts (4,676 lines, about 400 methods) | e.g. `getProductListData(id)`, `getMusicFileSignedUrl(path)`, `isAllAccessScope()`, `isAllLabelsSelected()`, `getSelectedOrganisation()`, `commaSeperator(value: number)` (`toLocaleString(undefined,{maximumFractionDigits:2})`), `static ALL_LABELS_SENTINEL='All'`. Exports `OrganisationOption`. | The large legacy API client for music, labels, clips, analytics and more. Uses its own cookie `header()`; the interceptor replaces Authorization. |
| `FugaService` | src/app/shared/api/fuga.service.ts (1,733 lines, about 95 methods) | — | Legacy Fuga / music distribution API and form helpers |
| `AiSongService` | src/app/shared/api/ai-song.service.ts | `options()`, `gpu()`, `create(body)`, `get(gid)`, `generateLyrics`, `saveLyrics(gid, lyrics, baseRevisionId, language?)`, `audioUrl(gid, vid): Observable<string\|null>`, `downloadFile`, `cancelVersion`, `retryVersion`, `select`, `link`, `static errorText(err, fallback='Something went wrong. Try again.')` | `/ai-songs` client. Has its own private `Envelope<T>`. The version create body carries `idempotency_key`. |
| `CronJobsService` | src/app/shared/api/cron-jobs.service.ts | `getJobs(includeSchedule=true)`, `getJob(cronUlid)`, `listRuns(filters)`, `setEnabled(queue, job, enabled)`, `getRun(id)` | Admin `/admin/cron-jobs`. Exports the `CronRun`, `CronJob`, `CronJobDetail` and related types. |
| Firebase helpers (functions, not a class) | src/app/shared/api/firebase-auth.service.ts | `firebaseAuthInstance(): Auth`, `firebaseSignIn(email, pw): Promise<string>`, `currentIdToken(forceRefresh=false)`, `sendVerificationEmail()`, `firebaseUpdateEmail(newEmail)`, `watchEmailVerified(pollMs=3000): Observable<boolean>` (a `timer(0, pollMs)` poll that completes on the first true) | Firebase Web SDK wrapper |
| `MusicAudioService` | src/app/shared/api/music-audio.service.ts | see 3d | Music asset id to a playable URL |

### 3b. Errors and toasts

| Name | File | API | Purpose |
|---|---|---|---|
| `ErrorReporterService` | src/app/shared/services/error-reporter.service.ts | `report(err: unknown, context?: Record<string, any>): void`, `reportMessage(message: string, context?): void` | Injectable wrapper over `Sentry.captureException` / `captureMessage`. Intended only for business-critical caught errors; HTTP errors are already reported by the interceptor. |
| `httpErrorReport()` and related | src/app/shared/http-error-report.util.ts | `httpErrorReport(error, method, url, client = currentClientState()): HttpErrorReport \| null`, `currentClientState(): ClientState`. Types `HttpErrorReport`, `ClientState`. | Decides whether a failed request goes to Sentry. Reported: 0, 404, 413, 415, 422 and 5xx. Not reported: 400, 401, 403, 429. Status 0 is skipped when offline or hidden, and is otherwise grouped as one warning per host. |
| `userFacingError()` and related | src/app/shared/utils/user-facing-error.util.ts | `userFacingError(err, fallback): string`, `isPlainMessage(msg): msg is string`, `audioReplaceMessage(raw, fallback)`, `audioReplaceErrorMessage(err, fallback)` | Shows the server's `error.message` only if it is plain language (300 characters or fewer, no technical words). Status 0 or 5xx always gets the fallback. Never uses an `HttpErrorResponse.message`. |
| `InlineStatusMessageService` | src/app/shared/common/inline-status-message/inline-status-message-services/inline-status-message.service.ts | `status$: Observable<InlineStatusConfig \| null>`, `show({message, autoDismiss?=true, duration?=6000})`, `clear()`. Type `InlineStatusConfig`. | The only shared status/toast service: a BehaviorSubject for the `app-inline-status-message` component (`@Input message, visible`, `@Output close`). About 7 TS uses. |
| Toast libraries | — | — | `ngx-toastr` is in package.json but not used (one import is commented out). `MatSnackBar` is only in a commented line. There is no global toast or snackbar service; some pages have their own local text toast (e.g. a-youtube-cms.component.ts). |
| Domain error classes | users/brands/*.service.ts | `BrandCampaignSaveError(message, fieldErrors)`, `ProductionMethodError(message, reason: 'confirm_required'\|'production_started'\|'', affected, status)`, `CampaignListError(message, status, fieldErrors)`, `Step4Error(message, status, fieldErrors, blockers)`, `EnrichedProfileError(message, status)` | Brand clients catch `HttpErrorResponse` and rethrow with the API's message plus 422 field errors (and 409 blockers in Step 4) |
| Upload diagnostics | src/app/shared/utils/upload-diagnostics.util.ts, upload-diagnostics.sentry.ts | `makeSupportRef(random?)`, `isFileReadable(file, timeoutMs=3000)`, `buildUploadReport(err, ctx, ref)`, `reportUploadError(...)`, `retryBreadcrumb(info)`, `logUploadFailure(err, ctx)`, `logUploadRetry(info)` | Support record and Sentry logging for failed music-form uploads |

### 3c. Credits and brands (`src/app/users/brands/`)

| Name | File | API | Purpose |
|---|---|---|---|
| `CreditService` | credit.service.ts | `getBalance(campaignId?): Obs<CreditBalance>`; `getQuote(operation: string, params?: Record<string,string\|number>): Obs<CreditQuote>`; `reserve({quoteId, campaignId?, operation, product?='brands', idempotencyKey?, generationJobRef?}): Obs<CreditReservation>`; `settle(reservationId, outcome: 'success'\|'partial'\|'failed', deliveredQty?, totalQty?): Obs<void>`; `release(reservationId, reason?): Obs<void>`; `getTransactions({page?, limit?, campaignId?, organisationId?}?): Obs<CreditTransactionPage>`; `getPackages(): Obs<CreditPackage[]>`; `adminAllocate(organisationId, creditQty, reason): Obs<{allocated, balanceAfter}>` | Pure client for `/brands/credits`. Has a private `ApiResponse<T>` and `extract()` returning `.data`. It sets its own `Authorization: Bearer localStorage.token`, which the interceptor overwrites. No error mapping. Used by CreditBalanceService, credit-buy and credit-history. |
| `CreditBalanceService` | credit-balance.service.ts | `balance$: BehaviorSubject<CreditBalance \| null>` (public, writable), `load(campaignId?)`, `refresh(campaignId?)` (same as load) | Shared live balance. Injected in the global header (`iconheader.component.ts`). On error it emits null. Call `refresh()` after reserve, settle or release. Each call subscribes again; there is no de-duplication. |
| `BrandConceptsService` | brand-concepts.service.ts | `get(campaignId)`, `quote(campaignId, action: ConceptQuoteAction): Obs<CreditQuote>` (concepts' own CreditQuote), `generate(campaignId, confirmation)`, `regenerateAll(campaignId, confirmation)`, `retryOpeningImage(campaignId, conceptId): Obs<OpeningImage>`, `save(campaignId, concept)` (sends `base_version`; 409 on conflict), `refine(campaignId, concept, instruction)` (nothing saved), `regenerate(campaignId, conceptId, confirmation)`, `select(campaignId, conceptId)`, `storyboard(campaignId, conceptId)`, `generateStoryboard(campaignId, conceptId, {aspectRatio?, sceneNumbers?})`, `jingle(...)`, `generateJingle(...)`, `removeJingle(...)`, `audioSrc(j: ConceptJingle): string` | Step 2 concepts client for `/brands/campaigns/{id}/concepts`. Maps snake_case to camelCase. Long jobs return 202 and the page polls. `imageSrc()` trusts only `data:image/svg+xml` and prefixes API paths with `environment.baseUrl`. |
| `CreditConfirmation` (type) and `newConfirmationKey()` | brand-concepts.service.ts | `interface CreditConfirmation { totalCredits: number; idempotencyKey: string }`; `newConfirmationKey(): string` (`crypto.randomUUID()` without dashes, falling back to time+random base36) | Idempotency key, one per confirmation of a credit dialog. Sent as `{cost_ack:{total_credits}, idempotency_key}`. Used by brand-step1 and brand-step2. |
| `BrandStepBarService` and `BrandStepBar` | brand-step-bar.service.ts | Service: `remember(campaignId, method)`, `for(campaignId, step: CampaignStepKey): BrandStepBar`. BrandStepBar (signals): `method`, `ready`, `progressBarData`, `currentStepIndex`, `badgeLabel` ("Step N of M"), `nextRoute`, `previousRoute`, `goToIndex(i)`, `goNext()`, `goBack()` | One step bar per page, driven by the production method. Caches the method per campaign for the session. |
| `BrandAccountService` | brand-account.service.ts | `summary$: BehaviorSubject<BrandAccountSummary \| null>`, `load()`. Type `BrandAccountSummary {planName: string\|null; brandCount: number}` | GET `/brands/account` |
| `BrandCampaignService` | brand-campaign.service.ts | `options()`, `get(id)`, `save(brief, status): Promise`, `createDraft(method, createKey): Promise` (idempotent through `create_request_key`), `setProductionMethod(id, method, confirm=false)`, `getProductionMethod(id): Obs<ProductionMethodState>`, `uploadAsset(id, file, purpose, onProgress): Promise<BrandAsset>` (signed URL plus plain XHR PUT plus `/complete`), `previousGuidelines(id)`, `reuseGuidelines(id, fromId)`, `removeAsset(id, assetId)` | Step 1 brief and production method |
| `BrandCampaignListService` | brand-campaign-list.service.ts | `list(page=1, status='', limit=CAMPAIGN_LIST_LIMIT): Promise<CampaignListPage>` | Campaign list |
| `BrandInfluencerService` | brand-influencer.service.ts | `state`, `search`, `recommended(id, refresh=false)`, `details`, `shortlist`, `update`, `remove`, `fetchContact`, `fetchAnalytics`, `saveBooking`, `cancelBooking`, `setCreatorBudget`, `setCreditCap`, `handoff` (all return Promises; private `run<T>()` unwraps the envelope) | Step 3 |
| `BrandStep4Service` | brand-step4.service.ts | `state`, `importCreators`, `handoff`, `generateBrief`, `regenerateBrief`, `refineBrief`, `saveBrief(…, baseVersion)`, `versions`, `version`, `rebase`, `submitBrief`, `approveBrief`, `rejectBrief`, `generateBriefs`, `setConsentUse`, `uploadAsset(…, onProgress, sceneNumber?)`, `deleteAsset`, `assetUrl`, `submitForReview`, `review`, `videoModels`, `estimateClips`, `generateClips(…, estimate)`, `createCreatorLink`, `creatorLinks`, `revokeCreatorLink`, `events` | Step 4 production |
| `BrandCreatorUploadService` | brand-creator-upload.service.ts | `view(token)`, `upload(token, file, kind, notes, onProgress, sceneNumber?)`, `remove(token, assetId)` | Public creator upload page; the token is the credential |
| `EnrichedProfileService` | enriched-profile.service.ts | `cohort(): Promise<PocCohort\|null>` (cached, null on 404 or 403), `profile(accountId, campaignId, evidence=false)` | Internal proof-of-concept, read-only |
| Workflow functions | brand-campaign-workflow.ts | `stepsFor`, `stepBarSteps`, `nextStep`, `previousStep`, `resumeStep`, `pageFor`, `routeForStep`, `nextRoute`, `previousRoute`, `openRoute`, `isStepApplicable`, `skippedSteps`, `bookingModesFor`, `isProductionMethod`, `methodOption`. Constants `CAMPAIGN_STEPS`, `PRODUCTION_METHODS`, `LEGACY_STEPS`, `STEP_ROUTES`, `BOOKING_MODES`. Types `ProductionMethod`, `CampaignStepKey`, `CampaignStep`, `ProductionMethodOption`, `BookingMode`. | Same table as the API's campaignWorkflow.js |
| `newCreateKey()` | brand-new-campaign/brand-new-campaign.component.ts (exported from a component file) | `newCreateKey(): string` gives `nc_<uuid without dashes>`, at most 64 characters | Idempotency key for creating a draft. Almost the same as `newConfirmationKey`. |

### 3d. Playback and audio (in detail)

#### `TrackPlaybackService`: src/app/shared/api/track-playback.service.ts
`@Injectable({ providedIn: 'root' })`: **an app-wide singleton** that owns **one `HTMLAudioElement` for the whole app**. Starting any track stops whatever was playing before.

Exported types:
- `interface PlayableTrack { isPlaying?: boolean; isLoading?: boolean; progress?: number /*0-100*/; rowClass?: string; audioUrl?: string | null /*cached URL*/; [key: string]: any }`. The service **writes these fields directly onto the object you pass in**.
- `type AudioUrlResolver = () => Observable<string | null>`

Public API:

| Member | Signature | Notes |
|---|---|---|
| `changes$` | `Observable<void>` | Fires on start, pause, timeupdate tick, end, stop and seek |
| `currentTrack` | getter `PlayableTrack \| null` | |
| `isCurrent` | `(track) => boolean` | Identity check (`===`) |
| `isPlaying` | getter `boolean` | `!audio.paused` |
| `currentTime` | getter `number` (seconds) | |
| `duration` | getter `number` | 0 when not finite |
| `progress` | getter `number` 0-100 | |
| `toggle` | `(track, resolve: AudioUrlResolver, activeRowClass = '') => void` | Plays the track, or pauses it if it is playing. Calls `resolve` only when `track.audioUrl` is empty, then caches the URL. Resets the previous track. Ignores a resolve result if another track was started in the meantime. A null URL or an error resets the track. |
| `pause` | `() => void` | Keeps the element and its position |
| `stop` | `() => void` | Disposes the element. **If the stopped track is the bar's track it also closes the global bar.** |
| `stopIfCurrent` | `(track) => void` | For `ngOnDestroy` |
| `seekToFraction` | `(fraction: 0..1) => void` | |
| `seekFromClick` | `(event: MouseEvent, bar: HTMLElement) => void` | |
| `barTrack`, `showBar` | public fields | **Global bottom "now playing" bar state** |
| `barTitle` | getter | `name \|\| track \|\| title` |
| `barProgress` | getter | |
| `barTime` | getter `"m:ss / m:ss"` | private `fmtTime(s)` gives `m:ss` |
| `playInBar` | `(track, resolve, activeRowClass='') => void` | Opens the global bar, then calls `toggle` |
| `seekBar` | `(event, bar) => void` | |
| `closeBar` | `() => void` | |

Facts:
- **Can it play any URL?** Yes. Pass any object as the track with `audioUrl` set, or a resolver `() => of(url)`. `new Audio(url)` is used directly, with no extra auth or headers. The shared `<app-player-bar>` does this itself: `toggle(track, () => of(track.audioUrl ?? null))`.
- **Side effects across the app:** `<app-player-bar>` is mounted once in `src/app/app.component.html`. `toggle()` alone does not open the bar, but it stops any other audio in the app, including a track shown in the bar (the bar stays open showing a track that is no longer current until `stop()` or `closeBar()`). `playInBar()` opens the global bar. `stop()` closes the bar when it belonged to that track. Volume, mute and speed are global (through AudioVolumeService).
- On an `error` event it resets the track and clears `audioUrl`, so an expired signed URL is resolved again next time. `play()` rejections are ignored.
- Used in about 27 files: PopIt, Music, track and music detail, AI song pages, Clips step2/cuts/editor, sd-player and others.

#### `AudioVolumeService`: src/app/shared/api/audio-volume.service.ts
Root singleton. Exports `DEFAULT_VOLUME = 0.5`, `PLAYBACK_RATES = [1, 1.5, 2, 2.5, 3] as const`, `DEFAULT_PLAYBACK_RATE = 1`.

| Member | Signature |
|---|---|
| `volume$`, `muted$`, `rate$` | Observables |
| `volume`, `muted`, `rate`, `silent` | getters (`silent` = muted or volume 0) |
| `rates` | `readonly number[]` |
| `setVolume(value: number)` | Clamped to 0-1. Volume 0 means muted. Saved to localStorage `audio-volume`. |
| `setRate(value: number)` | Only values in PLAYBACK_RATES. Saved to `audio-playback-rate`. Applied live. |
| `toggleMute()` | Unmuting at volume 0 sets the volume back to DEFAULT_VOLUME. Mute is not saved. |
| `attach(audio: HTMLAudioElement)` | Registers the element and applies volume, muted, `defaultPlaybackRate` and `playbackRate` |
| `detach(audio)` | Removes the element from the registry |

Any `<audio>` element, even one not owned by TrackPlaybackService, can follow the app's volume and speed through `attach`/`detach`.

#### `MusicAudioService`: src/app/shared/api/music-audio.service.ts
Root. `resolveAudioUrl(assetId: string | number, preferredAssetId?: string | number | null): Observable<string | null>` calls `productlist/data`, then either a GCS signed URL (`getMusicFileSignedUrl`) or the proxy `${baseUrl}/productlist/audio/${audio_file_name}` for an `uploads/` path. `audioUrlFrom(res, preferredAssetId?)` does step 2 only. Never throws; returns null on failure. **Only for music assets.** It works as an `AudioUrlResolver`: `() => musicAudio.resolveAudioUrl(id)`.

Related: `BrandConceptsService.audioSrc(jingle)` gives the jingle URL (GCS `audioUrl`, else `baseUrl + streamPath`). `AiSongService.audioUrl(gid, vid)` is another resolver.

### 3e. State

| Name | File | API | Purpose |
|---|---|---|---|
| `ListStateService` | src/app/shared/api/list-state.service.ts | `get/setPage`, `getScroll/saveScroll/clearScroll`, `get/setSort/clearSort`, `get/setSearch/clearSearch`, `getFilters<T>/setFilters/clearFilters`, `clearAll(key)`. Type `ListSortState`. | In-memory state for listing pages, keyed by route |
| `MusicListStateService` | src/app/shared/api/music-list-state.service.ts | extends ListStateService; `get/setLastActiveTab` | |
| `ContentCacheService` | src/app/shared/api/content-cache.service.ts | `get(key)`, `set(key, value)`, `clear()` | In-memory LRU cache (10 entries) |
| `ViewAllTransferService` | src/app/shared/view-all-transfer.service.ts | `set(data)`, `consume()` | Hands data to a "View all" page through one slot that is emptied when read |
| `ConnectPlatformService` | src/app/shared/api/connect-platform.service.ts | `setConnectData`, `getConnectData`, `clearConnectionData` | |
| `AnalyticServiceService` | src/app/shared/api/analytic-service.service.ts | many `*$` BehaviorSubject streams; `setFilters`, `resetFilters`, `getSanitizedFilters(view)`, `getFilters`, `analyticsYoutubeData(type, data)`, `analyticsContentIdData(type, data)` | Shared analytics data and filters |
| `ClipsStateService` (and functions `clipToDraft`, `serverClipDraftPatch`, `isOwnClipDraft`) | src/app/shared/clips-state.service.ts | `getDraft`, `updateDraft`, `togglePlatformSelection`, `selectAccount`, `getSelectedPlatforms`, `hasSelection`, `startEdit`, `setUploadProgress`, `reset`, `mergeConnectedAccounts`, `mergeGrantedYoutubeChannels`. Types `ClipDraft`, `ClipPlatform`, `PlatformAccount`, `EditOriginal`. | Clips draft wizard |
| `BulkUploadStateService` | src/app/shared/bulk-upload-state.service.ts | `save/get/clearAssets`, `save/get/clearExpectedFiles`, `applyStoresToAsset`, `setStoreTerritories`, `territorySummary` | Bulk upload |
| `LimitedAccessService` | src/app/shared/api/limited-access.service.ts | `get/setLimitedAccess`, `getSectionPermissions(): Obs`, `getSectionPermissionsSnapshot()`, `setSectionPermissions`, `fetchAndGet(): Obs<boolean>`, `reset()` | Section permissions |
| `PermissionsService` | src/app/shared/api/permissions.service.ts | `canView/canCreate/canEdit/canDelete/canApprove(section: string): boolean` | Permissions read from the app (the pattern for Music and Video) |
| `YoutubeCmsPermissionService` | src/app/shared/youtube-cms-permission.service.ts | `canApprove(): Observable<boolean>` | |
| `AssetIdService` | src/app/shared/services/asset-id.service.ts | `isUlid`, `isNumericId`, `getPreferredId(record)`, `normalizeId(id)`, `storeProductIds`, `getStoredProductAsset/FugaId/AssetId`, `clearStoredProductAsset` | Handles both id kinds: ULID and Fuga numeric |
| `ThemeService` | src/app/core/services/theme.service.ts | `enabled`, `currentTheme` (signal), `toggle()` | Dark/light via `data-theme`. Gated by `environment.enableLightMode`. |
| `SessionService` | src/app/shared/session.service.ts | `init()`, `endSession()` (idempotent) | The one way to log out and redirect to /signin |
| `IndexedDBService` | src/app/shared/indexed-db.service.ts | `createDatabase`, `addDatabase`, `deleteObjectStore`, `deleteDatabase`, `getDataFromIndexed` | |

### 3f. Other

| Name | File | API | Purpose |
|---|---|---|---|
| `NavigationService` | src/app/shared/navigation.service.ts | `getUserById`, `getUrl(path)`, `getUserIdentity`, `getParentSectionPath(url)`, `getErrorReturnPath(errorUrl, fromUrl)`, `navigateToDashboard()`, `navigate(route, queryParams?)` | |
| `NavigationHistoryService` | src/app/shared/navigation-history.service.ts | `start()`, `lastVisitedUrl` | Remembers the last real page (for the error page) |
| `LabelSwitchService` | src/app/shared/label-switch.service.ts | `start()`, `register(page)`, `unregister(page)`. Interface `LabelAwareDetailPage`. | Reacts when the label selector changes |

### 3g. Polling, interval and retry helpers
- **There is no shared polling helper.** Each page polls on its own: brand-step2 (`setInterval` every 3000 ms, 5-minute limit, `pollTimedOut`), video-clips (`timer(POLL_MS)` and `timer(0, POLL_MS)`), sd-cut-editor (`interval`), sd-cut-studio, spark-derivative (`interval(5000)`), video.component (`interval(20000)`), yt-upload-distribution (`timer(0, POLL_MS)`), clip-video-editor (`interval(2000)`). There are about 72 `setInterval(` calls in total.
- `watchEmailVerified(pollMs=3000)` in firebase-auth.service.ts is the only exported poll Observable.
- **Retry:** `uploadFileWithRetry` and `uploadFileResumable` (gcs-upload-retry.util.ts; waits of 2, 5 and 10 s with ±20% jitter). The interceptor retries a 401 once. store-listing uses the rxjs `retry({...})` operator once. `AiSongService.retryVersion` and `BrandConceptsService.retryOpeningImage` are API retries. There is no generic retry wrapper.
- `delay(ms): Promise<void>` in src/app/admin/a-youtube-cms-files/cms-files.util.ts.

### 3h. Idempotency and confirmation keys
| Helper | File | Format | Sent as |
|---|---|---|---|
| `newConfirmationKey()` | users/brands/brand-concepts.service.ts | `randomUUID` without dashes, or base36 time+random | `idempotency_key` (concept generate, regenerate, regenerate-all) |
| `newCreateKey()` | users/brands/brand-new-campaign/brand-new-campaign.component.ts | `nc_` + same, at most 64 characters | `create_request_key` |
| `CreditService.reserve({idempotencyKey})` | users/brands/credit.service.ts | caller supplies it | `idempotency_key` |
| inline in ai-song-studio.component.ts | — | `${Date.now().toString(36)}-${random}` | `idempotency_key` |
| inline in clips step4.component.ts (`submissionId`) | — | `randomUUID` or base36 fallback | submission id |

There is no shared id/uuid util. `src/app/ulid/` holds only an e2e spec (`ulid-routing.e2e.spec.ts`), not a generator. The only other `crypto.randomUUID()` is in brand-step1 (asset row key).

---

## 4. Utils

### 4a. Time
**There is no shared m:ss formatter outside the excluded time-format.util.ts.** Exported time and date functions:

| Function | File | Signature | Output |
|---|---|---|---|
| `clockText` | src/app/users/popit-detail/components/sd-cut-studio/cut-range.model.ts | `(ms: number): string` | "01:05.20" |
| `shortTime` | same | `(ms: number): string` | "1:05" |
| `formatReleaseDay` | src/app/shared/utils/scheduled-release.util.ts | `(day: string \| null \| undefined): string \| null` | "13 November 2026" from YYYY-MM-DD |
| `scheduledHoverText` | same | `(status, day): string \| null` | "Scheduled to go live on …" |
| `relativeTime` | src/app/users/music/marketing-insights/landing/mi-landing.util.ts | `(iso, now = new Date()): string` | "just now", "5m ago", "2h ago", "3d ago", "7 Oct" |
| `formatDay`, `formatDayLong`, `formatDayRange` | same | `(ymd)` / `(days[])` | "5 Oct 2026" and similar |
| `formatGrantDate` | src/app/admin/a-youtube-cms-shared/cms-grant-format.util.ts | `(value: string \| Date \| null \| undefined): string` | |
| `defaultScheduleTime`, `scheduleTimeForLater`, `isScheduleInFuture` | src/app/shared/clip-schedule-default.util.ts | `(now: Date)` / `(existing, now)` / `(at, now)` | Clip schedule defaults |
| `openDatePicker` | src/app/users/brands/brand-date-picker.util.ts | `(target: EventTarget \| null): void` | Opens the native date picker on click or focus |

**Private copies of m:ss formatting in components (duplicated code):** `TrackPlaybackService.fmtTime` (private); `formatDuration` in ai-song-detail, ai-song-list, ai-song-studio, clips step4, video-clips and sparkle; `fmt` in sd-player and sd-your-cuts; `clock` in music-flick and spark-video; `format` in youtube-short-player; `fmtMs`, `fmtClock` and `formatPreviewTime` in clips-editor-base; `clockText`, `fmtRuler` and `fmtSec` in clip-video-editor; `fmtDuration` in clip-video-upload ("m:ss min" / "N sec"); `formatFrameTime` in video-thumbnail and clips step2; inline in music-spark, waveform-region and clips-cuts. `formatTime(time: string)` in update-video-form and version-video-form. `padStart(2` appears in about 42 non-excluded files.

### 4b. Numbers and credits
| Function | File | Signature | Notes |
|---|---|---|---|
| `NumberAbbrPipe` | shared/api/number-abbr.pipe.ts | see Pipes | K/M/B |
| `compactNumber` | src/app/users/music/marketing-insights/landing/mi-landing.util.ts | `(value: number \| null \| undefined): string` | "1.2M", "12.4K"; null gives "-". The same idea as numberAbbr, written again. |
| `formatBytes` | src/app/admin/a-youtube-cms-files/cms-files.util.ts | `(bytes: number \| null \| undefined): string` | "1.4 GB"; private copies exist (`fmtSize` in brand-step1/4/creator-upload, `formatBytes` in music-upload forms, `formatSize` in several places) |
| `CommonServiceService.commaSeperator` | shared/api/common-service.service.ts | `(value: number) => string` | `toLocaleString(undefined, {maximumFractionDigits:2})` |
| `AccordionTableComponent.formatNumber` | components/newcomponents/accordion-table | method | en-US |
| `CreditBuyModalComponent.formatNumber` | users/brands/credit-buy/credit-buy-modal.component.ts | `(n: number): string` | `toLocaleString('en-IN')` |
| `formatCredits` | — | — | **Does not exist** |

Credit formatting is not consistent: brand-step2 uses `credits.toLocaleString('en-IN')`, the step1/step2 dialogs use `| number` (default locale en-US), brand-step3 uses `en-IN` for money and `en-US` for counts, and the excluded storyboard view uses `en-US`. `Intl.NumberFormat` is used only in heat-map (`en-IN`).

### 4c. IDs
See 3h. Also `AssetIdService.isUlid/normalizeId/getPreferredId`, `isConceptUlid(id)` and `themeRouteId(t)` (mi-landing.util.ts), and `pictureKey({platform, handle})` (picture-refresh.util.ts). `makeSupportRef(random?)` (upload-diagnostics.util.ts) makes a support reference string.

### 4d. Errors
`userFacingError`, `isPlainMessage`, `audioReplaceMessage`, `audioReplaceErrorMessage` (user-facing-error.util.ts); `httpErrorReport`, `currentClientState` (http-error-report.util.ts); `uploadFailureMessage(kind)`, `isRetryableUploadStatus(status)`, `FileUploadError` (gcs-upload-retry.util.ts); `AiSongService.errorText` (static); `publishFailuresFrom(res)`, `platformLabel(key)` (clip-publish-failures.util.ts); merge-gate messages in clip-merge-gate.util.ts.

### 4e. Other utils (one line each)
| File | Exports |
|---|---|
| src/app/shared/utils/gcs-upload-retry.util.ts | `putFileToSignedUrl(url, file, contentType): Promise<number>` (plain XHR), `uploadFileWithRetry(opts): Promise<string>`, `putChunkToSession`, `uploadFileResumable(opts)`, `UploadedFileTracker` (`pathFor`, `remember`, `clear`), `uploadOnce(tracker, kind, file, upload)`, `DEFAULT_RETRY_DELAYS_MS`, `DEFAULT_CHUNK_BYTES` |
| src/app/shared/utils/preload-images.util.ts | `preloadImages(urls, timeoutMs = 8000): Promise<void>`: downloads and decodes images before a page is revealed |
| src/app/shared/utils/store-status.util.ts | `STORE_STATUS_LABELS`, `STORE_STATUS_CLASSES`, `getStoreStatusLabel`, `getStoreStatusClass` |
| src/app/shared/utils/music-row-route.util.ts | `resolveMusicRowUrl(row, labelUlid?)`, `musicRowDisplayStatus(row)` |
| src/app/shared/utils/youtube-watch.util.ts | `youtubeWatchId(id, status?)`, `openYoutubeVideo(id)` |
| src/app/shared/validators/contributor-name.util.ts | `normalizeArtistName`, `isLikelyFullPersonName`, `formatContributorAbbreviation`, `rolesRequireFullName`, `contributorFullNameMessage`, `CONTRIBUTOR_FULL_NAME_MESSAGE` |
| src/app/shared/render-stack.util.ts | `RENDER_STACK_KEY`, `readRenderStack()` |
| src/app/shared/clip-*.util.ts | account label (`tiktokAccountLabel`), label options (`buildClipLabelOptions`, `defaultClipLabelId`, `clipLabelName`, `readClipLabelSources`), merge gate (`mergeGateFromDraft`, `checkMergeGate`), preview source (`choosePreviewUrl`), privacy (`tiktokChoicesFor`, `youtubePrivacyFor`, `buildPrivacyConfig` …), review rows, schedule (`effectiveSchedules`, `isScheduleComplete`, `buildSchedulePayload`), step2 validation (`validateStep2`) |
| src/app/users/clips/clip-platform-status.util.ts | `PLATFORM_NAMES`, `PLATFORM_DOT_ORDER`, `STATUS_MAP`, `normaliseSelectedPlatforms`, `buildPlatformDots` |
| src/app/users/clips/channels/channels.util.ts | `toChannelRow` |
| src/app/users/brands/picture-refresh.util.ts | `pictureDueAt(items, fetchedAt)`, `mergePictures(current, fresh)`, `REFRESH_AHEAD_MS`, `UNKNOWN_EXPIRY_MS`, `pictureKey` |
| src/app/users/Detials-page/music-asset-details.util.ts | `buildMusicAssetDetails(res)`, `buildMusicChipInfo(res, details)` |
| src/app/users/Detials-page/prism-detail.util.ts | `splitPrismStores`, `storePlatformKey`, `buildPrismStoresTable`, `fetchPrismOpportunityLevel`, `fetchPrismOpportunity`, `prismStoresHasData`, `earlyPrismIsrc` |
| src/app/users/music/marketing-insights/landing/mi-landing.util.ts | labels and status maps, `sentenceCase`, `categoryLabel`, `sentimentSegments`, `sentimentTitle`, `whyThisMatters`, `levelClass`, `miTrackUrl` (plus the time and number helpers above) |
| src/app/admin/a-youtube-cms-*/*.util.ts | `cms-files.util` (zip build/read, chunked `putChunk`, `UploadAbortedError`, `formatBytes`, `delay`), `cms-history.util` (`toHistoryRow`), `cms-menu.util` (`cmsMenuItems`) |
| src/app/amplify/.../never-deliver-stores.util.ts | `isNeverDeliver`, `isCurrentFugaStore` |
| src/app/shared/api/age.utils.ts / countrycode.utils.ts | `transformAgeLabel`, the `countryCode` map |

---

## 5. Models

### 5a. `src/app/users/brands/credit.model.ts` (complete)
| Export | Kind | Fields |
|---|---|---|
| `CreditBalance` | interface | `total: number; reserved: number; consumed: number; available: number` |
| `CreditQuote` | interface | `quoteId: string; creditCost: number; pricingVersionId: number; expiresAt: string` |
| `CreditReservation` | interface | `reservationId: string; creditCost: number; balanceAfter: number` |
| `CreditTransaction` | interface | `id: string; campaignId: number \| null; userId: number; product: string; operation: string; transactionType: 'allocation' \| 'reservation' \| 'consumption' \| 'release' \| 'refund' \| 'adjustment'; creditQty: number; status: 'pending' \| 'settled' \| 'released' \| 'failed'; reason: string \| null; createdAt: string; settledAt: string \| null` |
| `CreditTransactionPage` | interface | `transactions: CreditTransaction[]; total: number; page: number; pages: number` |
| `CreditPackage` | interface | `id: number; name: string; creditQty: number; priceUsd: number; currency: string` |
| `CreditConfirmItem` | interface | `label: string; credits: number` |
| `CreditConfirmOperation` | interface | `heading: string; description: string; items: CreditConfirmItem[]; totalCredits: number` |
| `conceptGenerateOperation()` | function | gives "Generate your concepts?" with items 3 concepts (45) and 3 opening images (15), total 60 |
| `conceptRegenerateOperation()` | function | gives "Replace this creative concept?" with "1 concept + image" (20), total 20 |
| `storyboardImageOperation()` | function | gives "Generate scene image?" with "1 scene image" (15), total 15 |
| `jingleOperation(durationSeconds: number, credits: number)` | function | gives "Generate jingle?" with `${d}s jingle` |
| `videoOperation(scenes: {sceneNumber; durationSeconds; credits}[])` | function | gives "Generate video clips?" with one item per scene ("Scene N (Ds)"), total = sum |

Notes: the comments name a `CreditConfirmModalComponent`, but **no such component exists**, and **none of the five operation builders is imported anywhere** (only `credit.model.ts` mentions them). The prices are hard-coded in the front end. The live concept flow uses `BrandConceptsService.quote()` instead.

### 5b. `src/app/users/brands/brand-concepts.model.ts` (complete)
| Export | Kind | Fields / values |
|---|---|---|
| `ConceptScene` | interface | `sceneId: string \| null; sceneNumber: number; title: string; durationSeconds: number; visual: string; voiceover: string; onScreenText: string` |
| `ConceptMusic` | interface | `included: boolean; direction: string` |
| `ConceptStatus` | type | `'ready' \| 'generating' \| 'failed'` |
| `OpeningImageStatus` | type | `'none' \| 'generating' \| 'ready' \| 'failed'` |
| `OpeningImage` | interface | `status: OpeningImageStatus; imageSrc: SafeUrl \| string; error: string; aspectRatio: string; sceneId: string \| null; current: boolean` |
| `CreativeConcept` | interface | `conceptId: string; slot: number (1-3); version: number; status: ConceptStatus; error: string; title: string; summary: string; hook: string; scenes: ConceptScene[]; script: string; durationSeconds: number; music: ConceptMusic; callToAction: string; updatedAt: string; creativeDirection: string; sceneCount: number; totalDurationSeconds: number; edited: boolean; fromOlderBrief: boolean; briefVersion: number \| null; regenerateError: string; openingImage: OpeningImage; hasDownstreamAssets: boolean` |
| `BriefSummary` | interface | `product: string; objective: string; audience: string` |
| `ConceptCreditAction` | type | `'generate' \| 'regenerate_concept' \| 'regenerate_all'` |
| `ConceptQuoteAction` | type | `ConceptCreditAction \| 'video_estimate'` |
| `CreditQuote` | interface | `action: ConceptQuoteAction; credits: number; balance: number; balanceAfter: number; sufficient: boolean`. **Same name as `credit.model.ts` `CreditQuote` but a different shape.** |
| `CampaignConcepts` | interface | `campaignId: string; briefVersion: number; brief: BriefSummary; generationStatus: 'idle' \| 'generating' \| 'ready' \| 'failed'; generationError: string; concepts: CreativeConcept[]; selectedConceptId: string \| null; selectedVersion: number \| null` |
| `MediaStatus` | type | `'none' \| 'generating' \| 'ready' \| 'partial' \| 'failed'` |
| `StoryboardFrame` | interface | `sceneNumber: number; sceneTitle: string; status: string; imageSrc: SafeUrl \| string; error: string` |
| `ConceptStoryboard` | interface | `conceptId: string; conceptVersion: number; status: MediaStatus; aspectRatio: string; frames: StoryboardFrame[]` |
| `ConceptJingle` | interface | `conceptId: string; conceptVersion: number; status: 'none' \| 'generating' \| 'ready' \| 'failed'; error: string; audioUrl: string; streamPath: string; durationSeconds: number; lyrics: string; styleTags: string[]` |
| `CONCEPT_DURATIONS` | const | `[15, 30, 45, 60, 90]` |

`CreditConfirmation { totalCredits: number; idempotencyKey: string }` is defined in brand-concepts.service.ts, not in the model file.

### 5c. Envelope / ApiResponse types
There is **no shared exported envelope type**. Each service declares its own private copy:
- `interface Envelope<T> { code: number; status: 'success' | 'failure'; message: string; data: T; errors?: Record<string,string> }` in brand-campaign, brand-campaign-list, brand-creator-upload, brand-influencer and brand-step4 services.
- The same without `errors` in brand-concepts.service.ts, enriched-profile.service.ts and ai-song.service.ts.
- `interface ApiResponse<T> { code: number; status: string; message: string; data: T }` in credit.service.ts.
- `interface ApiEnvelope<T> { success: boolean; data: T }` in users/Detials-page/video-clips/video-clips.service.ts.
- Exported: `ApiResponseWithAssetId<T> { success: boolean; data: T; metadata?: { asset_id?, fuga_id?, name?, type?, breadcrumb?: {label,url,linkable}[], … } }` in src/app/shared/services/asset-id.interfaces.ts.

That is 9 private copies (7 `Envelope`, 1 `ApiResponse`, 1 `ApiEnvelope`).

### 5d. Other models (summary)
| File | Main exports |
|---|---|
| src/app/shared/api/creator-connect.model.ts | `MatchStatus`, `MatchCandidate`, `ConnectedAccount`, `ShareRow`, `PostMetric`, `SharedInsights` |
| src/app/shared/api/creator-onboarding.model.ts | `ConnectionState`, `ClipsHealth`, `ProvenanceField`, `CreatorAccount`, `OnboardingConnection`, `CreatorMe`, `OnboardingReason` |
| src/app/shared/services/asset-id.interfaces.ts | `ProductAsset`, `ApiResponseWithAssetId<T>`, `DualIdRecord`, `AssetIdentifier = string \| number`, `MusicListItem`, `TrackItem` |
| src/app/shared/api/track-playback.service.ts | `PlayableTrack`, `AudioUrlResolver` (see 3d) |
| src/app/users/brands/brand-campaign.model.ts | `BrandCampaignStatus`, `BrandOption`, `BrandLanguage`, `CodeName`, option types, `BrandCampaignOptions`, `BrandAssetKind`, `BrandAssetPurpose`, `ASSET_PURPOSES`, `BrandProductionMethod`, `BrandAsset`, `BrandSuccessMetric`, `BrandCampaignBrief`, `BRAND_STEPS`, `PLATFORM_OPTIONS`, `UploadRules`, `UPLOAD_RULES`, `assetKind(type, name)` |
| src/app/users/brands/brand-campaign-list.model.ts | `CampaignListStatus`, `CampaignListItem`, `CampaignListPage`, `CAMPAIGN_LIST_LIMIT = 20`, `STATUS_FILTER_OPTIONS`, `campaignStep()`, `listMethod()`, `listResumeStep()` |
| src/app/users/brands/brand-influencer.model.ts (snake_case) | `CreatorStatus`, `ProviderMode`, `CreatorSnapshot/Result`, `FetchedPart<T>`, `CreatorContact`, `CreatorAnalytics`, `ProductionMode`, consent types, `BookingTerms`, `ShortlistEntry`, `Step3Budget`, `Step3Credits`, `Step3State`, `SearchFilters`, `SearchResult`, `RecommendedResult`, `CreatorDetails`, `HandoffPayload`, plus option constants (including `ASPECT_RATIOS`) |
| src/app/users/brands/brand-step4.model.ts (snake_case) | `ProductionStatus`, `ProductionMode` (also declared in the influencer model), `AspectRatio = '9:16'\|'1:1'\|'4:5'\|'16:9'`, `BriefJobStatus`, `AssetKind`, `UploadKind`, `SceneState`, `ConsentUseCategory`, `BriefScene`, `BriefContent`, `Blocker`, `ProductionAsset`, `Production`, `Step4State`, brief version types, `UploadTarget`, `VideoModel(s)`, `ClipEstimate(Scene)`, `CreatorLink`, label maps, `BRIEF_ASPECT_RATIOS`, `VIDEO_UPLOAD` |
| src/app/users/brands/enriched-profile.model.ts | `Unavailable`, `PocStatus`, `PocMember`, `PocCohort`, `PostRef`, `MetricValue`, `Suitability`, `EvidenceField`, `Classification`, `EnrichedProfile`, `isUnavailable()` |
| src/app/users/brands/brand-campaign.service.ts (types in a service file) | `ProductionMethodImpact`, `ProductionMethodState` |
| src/app/users/brands/brand-creator-upload.service.ts | `CreatorUploadKind`, `CreatorFile`, `CreatorUploadView` |


---

# Part 3. Global styles, mixins and UI guidelines


Read-only inventory of global SCSS: classes, mixins and variables. Source repo: `ivy-app`, branch
`feature/brands-storyboard-api`, 23 Dec 2026. Angular 21.2, Angular Material 21.2, Bootstrap 4.6.2.

## 0. How styles get loaded (global vs import)

`angular.json` → `build` and `test` `"styles"` list only one file: **`src/app/styles/styles.scss`**.
Everything global comes through that file. It loads:

| Source | How | Global? |
|---|---|---|
| `bootstrap/dist/css/bootstrap.css` (4.6.2) | `@import` | Yes, all Bootstrap 4 utilities (`d-flex`, `mb-3`, `col-*`, `row`, `container`...) |
| `@angular/material/prebuilt-themes/indigo-pink.css` | `@import` | Yes |
| `src/app/styles/custom-m3-theme.scss` | `@use` | Yes. Dark M3 theme on `html body:not(.demo-experimental-theme)` (primary azure, tertiary blue), zero letter-spacing on every `--mat-*-tracking` token |
| `assets/base/_variables.scss` | `@use ... as *` | Variables only (no CSS) |
| `assets/base/_mixins-no-prefixed.scss` (forwards `_mixins.scss` minus `transition`/`transform`) | `@use` | Mixins only |
| `assets/base/_vendor-prefixes.scss` | `@use` | Mixins only |
| `assets/base/_index.scss` | `@include emit-index` | Yes (also runs `emit-mixins` keyframes and `emit-fonts` icon fonts) |
| `assets/base/_webfonts.scss` | `@include emit-webfonts` | Yes (Manrope @font-face + Material font tokens). Import ONLY here |
| `assets/components/header.scss` | `@include emit-header` | Yes |
| `assets/components/button.scss` | `@import` (plain, top level) | Yes |
| `assets/components/footer.scss` | `emit-footer` | Yes |
| `assets/components/page-layout.scss` | `emit-page-layout` | Yes |
| `assets/components/signup.scss` | `emit-signup` | Yes |
| `assets/components/tab.scss` | `emit-tab` | Yes |
| `assets/components/card.scss` | `emit-card` | Yes |
| `assets/components/leaderboard.scss` | `emit-leaderboard` | Yes |
| `assets/components/table.scss` | `emit-table` | Yes |
| `assets/components/menu.scss` | `emit-menu` | Yes |
| `assets/components/dashboard.scss` | `emit-dashboard` | Yes |
| `assets/components/action-dropdown.scss` | `emit-action-dropdown` | Yes |
| `assets/components/checkbox.scss` | `emit-checkbox` | Yes |
| `assets/form/form.scss` | `emit-form` | Yes |
| `assets/form/checkboxradio.scss` | `emit-checkboxradio` | Yes |
| `assets/css/font-awesome.css`, `assets/css/line-awesome.css` | `@import` | Yes (`.fa*`, `.la*` icon classes) |
| `styles.scss` own rules (~1,300 lines) | inline | Yes |

**Not global (must be imported per component).** Every `_`-prefixed partial in `src/assets/components/`
wraps its CSS in an `emit-*` mixin. A component SCSS loads it with `@use` and then `@include`s it:

```scss
@use "/src/assets/components/delete-popup" as *;
@include emit-delete-popup;
```

| Partial | Mixin | Used by (count of component SCSS files) |
|---|---|---|
| `_button-loader.scss` | `emit-button-loader` | 6 |
| `_delete-popup.scss` | `emit-delete-popup` | 17 |
| `_form-modal.scss` | `emit-form-modal` | 8 |
| `_help-text.scss` | `emit-help-text` | 3 |
| `_page-load-overlay.scss` | `emit-page-load-overlay` | 2 (common-table, accordion-table) |
| `_render-blk.scss` | `emit-render-blk` | 62 |
| `_slide-up-panel.scss` | `emit-slide-up-panel` | 1 (video-clips) |
| `_copy-tooltip.scss` | `emit-copy-tooltip` | 6 |
| `_compact-select.scss` | `emit-compact-select` | 3 |
| `_check-accordion.scss` | `emit-check-accordion` | 2 (music-spark, ai-song-studio) |
| `_form-artist-blocks.scss` | `emit-form-artist-blocks` | asset step/edit forms |
| `_form-artist-blocks-with-delete.scss` | `emit-form-artist-blocks-with-delete` | upload forms |
| `_form-artist-tooltips.scss` | `emit-form-artist-tooltips` | asset forms |
| `_form-floating-dropdown.scss` | `emit-form-floating-dropdown` | asset/upload forms |
| `_form-radio.scss` / `_form-radio-alt.scss` | `emit-form-radio` / `emit-form-radio-alt` | forms |
| `_form-sample-name-box.scss` / `-narrow` | `emit-form-sample-name-box` / `-narrow` | forms |
| `_form-subgenre.scss` / `-alt` | `emit-form-subgenre` / `-alt` | forms |
| `base/fonts.scss` | `emit-fonts` | already run by `emit-index`; some newcomponents call it again |
| `base/_mixins.scss` | `emit-mixins` (keyframes `shrink-bounce`, `checkbox-check`) | already run by `emit-index`; some newcomponents call it again |

**Dead file.** `assets/components/accord.scss` (`.form-accord-content`, `.form-accord-btn`,
`.form-accord-blk:not(.active) .floating-label`) is not imported anywhere, so its rules never reach the page.

**Note.** `UI_GUIDELINES.md` says to use `@import "/src/assets/components/<name>"`. That no longer works on its
own, because the partials now wrap their CSS in `emit-*` mixins. Use `@use` + `@include emit-<name>`. For
variables, current code uses `@use "/src/assets/base/variables" as *;`. (`@import` still compiles but is
deprecated.)

---

## 1. Variables (`src/assets/base/_variables.scss`)

**Fonts.** `$primary-font-name: 'Manrope'`, `$primary-font-weights: 200 800`, `$Bodyfont` and `$Headingfont`
(both `Manrope, sans-serif`). `$relative-path: '/html'` (legacy).
In `_webfonts.scss`: `$primary-font-version: 'v1'`, `$primary-font-path`, `$material-font-tokens` (list).

**Font sizes.**

| Variable | px |
|---|---|
| `$font-xs` | 10 |
| `$font-sm` | 11 |
| `$body-size` | 12 |
| `$font-sm-md` | 13 |
| `$font-md` | 14 |
| `$subheading-size` | 16 |
| `$font-lg` | 18 |
| `$heading-size` | 20 |
| `$font-xl` | 24 |
| `$font-xxl` | 32 |

**Colours.**

| Scale | Names (hex) |
|---|---|
| Pink | `$pink-050` #FFEFF5, `$pink-100` #FFDFEB, `$pink-200` #FFBED7, `$pink-300` #FF9EC2, `$pink-400` #FF7DAE, `$pink-500` #FF5D9A |
| Slate | `$slate-050` #DCD8D9, `$slate-100` #B9B1B3, `$slate-200` #97898D, `$slate-300` #716568, `$slate-400` #4A4244, `$slate-500` #231F20, `$slate-600` #1C191A, `$slate-700` #151313, `$slate-800` #0E0C0D, `$slate-900` #070606 |
| Sparkle (teal) | `$sparkle-100` #CCFAF0, `$sparkle-200` #99F4E1, `$sparkle-300` #66EFD3, `$sparkle-400` #33E9C4, `$sparkle-500` #00E4B5, `$sparkle-800` #005B48, `$sparkle-900` #002E24 |
| Error | `$error-500` #EF4444, `$error-600` #DC2626 |
| Chart | `$chart-orange` #FF7A1A, `$chart-purple` #B56BFF, `$chart-yellow` #F5E85C, `$chart-cyan` #00D9D2, `$chart-pink` #FF66C4, `$chart-green` #5BEA45, `$chart-teal` #08D9D6 |
| Other | `$track-grey` rgba(150,150,150,0.25) (unfilled slider/progress track) |

**Spacing and radius.** There are no spacing or radius variables. Use the 8px grid (UI_GUIDELINES).

**Breakpoints.** There are no breakpoint variables. `$breakpoints` is referenced by the `font-size` mixin but
never defined, so calling it without a second argument fails. Media queries use hard-coded px. Seen globally:
576, 767/768, 875, 991/992, 1024/1025, 1200, 1480, 1500, 1640. Bootstrap 4 breakpoints apply: sm 576, md 768, lg 992,
xl 1200.

**Partial-local variables (not exported to pages).** `$footer-bottom-gap: 56px`, `$footer-text-gap: 20px`,
`$grouped-btn-height: 96px` (footer.scss). `$page-load-fade: 0.2s ease` (_page-load-overlay).
`$ce-slide: 0.35s ease-in-out` (_slide-up-panel). `$sp-accordion-ease`, `$sp-accordion-time` (_check-accordion).

**CSS custom properties used by global CSS.** `--active-line`, `--active-width` (set from JS on `.tab-btns`
/ `.tab-nav1` for the moving underline). Material tokens are overridden in `.amplify-menu` / `.account-nav-menu`.

---

## 2. Mixins and functions

To use them, `@use "/src/assets/base/mixins-no-prefixed" as *;` and/or `@use "/src/assets/base/vendor-prefixes" as *;`.
The `transition` and `transform` mixins come from `_vendor-prefixes` (the full compass-style output).
`_mixins-no-prefixed` forwards `_mixins.scss` without those two names, so loading both files is unambiguous.

| Mixin / function | File | What it does |
|---|---|---|
| `font-size($fs-map, $fs-breakpoints: $breakpoints)` | _mixins | Responsive font-size per breakpoint map. `$breakpoints` is undefined, so you must pass the 2nd argument |
| `width-height($w, $h)` | _mixins | Sets width and height |
| `bg-positions($repeat, $align, $size)` | _mixins | background-repeat/position/size. Defined twice; the 2nd wins (default `no-repat` typo, uses `background-size` mixin) |
| `background-size($size)` | _mixins | Prefixed background-size |
| `placeholder { ... }` | _mixins | Placeholder styles. Defined twice; the 2nd (`&::-webkit-input-placeholder` etc., nested on the selector) wins |
| `position($position, $top, $right, $bottom, $left)` | _mixins | Position shorthand |
| `transition($t...)` | _vendor-prefixes (the _mixins one is hidden) | -webkit/-moz/-o/standard transition, with delay handling |
| `transform($t...)` | _vendor-prefixes | -webkit/-moz/-ms/-o/standard transform |
| `display-flex($display: flex)` | _vendor-prefixes | `display: -webkit-flex; display: flex` |
| `justify-content($v)`, `align-items($v)`, `flex-direction($v)` | _vendor-prefixes | Prefixed flex properties. Note: UI_GUIDELINES says to prefer Bootstrap `d-flex` utilities. There are no `flex-center` / `flex-between` mixins |
| `transition-property`, `transition-timing-function`, `transition-duration`, `transition-delay` | _mixins | Prefixed long-hands |
| `transition-event($props: all, $duration: .15s, $timing: linear)` | _mixins | All three long-hands at once |
| `keyframes($name) { ... }` | _mixins | Prefixed @keyframes |
| `animation($str)` | _mixins | -webkit + standard animation |
| `ifont` | _mixins | `icomoon` icon-font setup (legacy) |
| `linear-gradient($direction, $stops...)` | _mixins | Gradient with a flat fallback and -webkit legacy syntax. Helper functions `convert-angle`, `is-direction`, `legacy-direction` |
| `text-shadow($l, $t, $r, $c)`, `box-shadow($l, $t, $r, $c)`, `border-radius($r)` | _mixins | Prefixed shorthands |
| `loading-shimmer($strength: 0.08)` | _mixins | Sweeping light band for loading boxes (Clips Editor). Goes on an overlay (`::after` or its own element). Respects `prefers-reduced-motion` |
| `emit-mixins` | _mixins | Outputs keyframes `shrink-bounce`, `checkbox-check` (already global through `emit-index`) |
| `emit-*` (index, webfonts, fonts, header, footer, page-layout, signup, tab, card, leaderboard, table, menu, dashboard, action-dropdown, checkbox, form, checkboxradio) | each partial | Output that partial's CSS. Called once in styles.scss. Do not re-include in components (it duplicates CSS) |
| `emit-*` for the `_` partials | see section 0 | Include per component |

Global keyframes: `shrink-bounce`, `checkbox-check` (defined in both `_mixins` and `checkboxradio`; the later
one wins), `checkbox-check-grid`, `cbx-wave`, `dot-pulse`, `dot-pulse-before`, `dot-pulse-after`.

---

## 3. Buttons and links

All global (`button.scss`, `_index.scss`, `styles.scss`).

| Class | File | What it does / when to use | Notes |
|---|---|---|---|
| `.button` | button.scss | Primary button: sparkle-500 fill, slate-900 text, 700 weight, radius 8, 42px tall, padding 10px 14px, min-width 132, flex-centred, gap 4. Hover turns it pink-300 | Works on `<button>` or `<a>`. Child `.n-im` / `.ac-im` swap icons on hover (`.ac-im` hidden until hover) |
| `.button.secondary` | button.scss | Outline: transparent, 2px sparkle-500 border and text. Hover: pink-300 border and text | |
| `.button.tertiary` | button.scss | Quiet: slate-700 fill, sparkle text, padding 10px 16px, `min-width:auto`. Hover pink-200 text | Use for Guide / low-emphasis actions |
| `.button.quaternary` | button.scss | Small tag-like button: padding 3px 10px, radius 2, 12px, weight 500 | Different from the stand-alone `.quaternary` link below |
| `.button.badge-btn` | button.scss | Pink-300 fill, padding 8px 12px, `min-width:auto` | |
| `.button.action-btn` | button.scss | min-width 132 (same as base) | |
| `.button.disabled` | button.scss | Opacity 0.3, `pointer-events:none` | |
| `.button.loading` | button.scss | Adds a transparent `::after` overlay that blocks clicks | |
| `.button-del` | button.scss + _delete-popup | Same base look as `.button`. The partial adds min-width 150, min-height 40 | Used for the confirm button in delete popups |
| `.quaternary` (usually `a.quaternary`) | button.scss | Text link, 700 weight, with an underline that grows from the centre on hover (pink-200 bar) | `.quaternary.active` keeps the underline. `.quaternary.delete` is error-600 text and bar. Standard "Cancel" / "No, cancel" link in popups |
| `button:disabled` | button.scss | Every disabled `<button>`: opacity 0.5, `pointer-events:none` | |
| `.browse-btn` | button.scss | Wrapper for file input styled as a button: `input[type=file]` stretched invisibly over it | Hover recolours an inner `.button.secondary` |
| `.circle-icon` | _index | 40px round sparkle-500 icon button, 0.5s transition | `.circle-icon.close_icon`: rotated 45° (put a "+" image inside to get an "x"), slate-600 background. `.circle-icon.primary-circle`: sparkle background, slate-600 colour. `a.circle-icon:hover`: slate-800 background, rotates 135°. Markup: `<a class="circle-icon close_icon" href="javascript:void(0);"><img src="assets/images/plus2.svg"></a>` |
| `.white-icons` | _index | 32px round, #fff3fb background | Same `.close_icon` / `.primary-circle` / hover-rotate modifiers |
| `.left_arrow` | _index | 45px round outline arrow (sparkle). `.las` icon inside | `.left_arrow.v1`: hover pink-300 and spins. On 991px and up it is positioned absolutely at top-left |
| `.page-arrow` | _index | Full-width "next page" row with sparkle top/bottom borders and an `h2` | `.page-arrow.left-side` aligns left. Hover turns it pink-300 and spins the `.left_arrow` |
| `.cms-icon .menu-btn` | _index | 45px round outline icon button (sparkle border, 26px `i` icon); hover pink-300 | Global only inside `.cms-icon`. `a.menu-btn` elsewhere is styled by component SCSS (menus, cms-header). `.menu-btn.deactive`: opacity 0.2; hover toggles `.in-st` / `.ac-st` children |
| `.link-anim` | _index | Link or `span` with a centre-grow pink-200 underline on hover | `.active` keeps the underline |
| `.hover-anim .anim` | _index | Hovering the parent turns `.anim` pink-300 and grows a 1px underline | |
| `a` | _index | sparkle-500, hover pink-200, 0.5s transition, no underline | Inside tables: sparkle-500 `!important`, hover pink-100 (styles.scss) |
| `.atag` | styles.scss | sparkle-500 `!important` | |
| `.steplink:hover` | styles.scss | slate-600 | |
| `.unlinkable` | _index; also `.brudcrums a.unlinkable` in menu.scss | `pointer-events:none`, slate-050 | Breadcrumb's current item |
| `.button-cursor`, `.cursor-pointer` | styles.scss | `cursor:pointer` | |
| `.panel-delete-btn` | styles.scss | error-600 text and 2px border (`!important`) | Add to `.button.secondary` for a red outline delete |
| `.grouped-btn` | styles.scss | Fixed full-width bottom action bar (slate-700, padding 24px 0). Inner `.button` is 48px tall, min-width 180 | footer.scss adds 96px of footer padding when it is present (except `.popit-player` unless `.show`) |
| `.tab-nav .button.active` | tab.scss | Active CMS tab button = filled sparkle | |
| `.ping-bg .button` / `.ping-bg-green .button` | _index | Slate text on pink backgrounds. `.secondary` gets a slate border | |

No global CSS exists for `.delete-popup-cancel` or `.loader-btns`. They show up in markup but are only hooks.

---

## 4. Busy and loader states

| Class | File | Global? | What it does / markup |
|---|---|---|---|
| `.button-loader-blk` | button.scss | Yes | Wrapper (position relative, fit-content) around a `.button` or `.button-del`. With **`.active`** on the wrapper, the inner `.button` / `.button-del` text becomes sparkle-on-sparkle (hidden) and `.dot-pulse-blk` turns visible (opacity 1, z-index 2) |
| `.button-loader-blk.hider` | button.scss | Yes | Adds a pink-200 `::after` block behind the button that shows when active |
| `.dot-pulse-blk` | button.scss | Yes | Absolutely centred holder for the dots. Opacity 0 until the wrapper is `.active` (or, with `_button-loader`, until the button itself is `.active`) |
| `.dot-pulse` | button.scss | Yes | 3-dot pulsing loader (slate-500 dots, using the off-screen `left:-9999px` box-shadow trick) |
| `.button.active .dot-pulse-blk` | _button-loader.scss | Import | Variant where `.active` goes on the **button**, and the `.dot-pulse-blk` sits inside the button. It gets a sparkle pill (padding 15px 34px, radius 34) that covers the label. `.button.active:hover` stays sparkle. `.button.secondary.active .dot-pulse-blk` is a wider pill (padding 15px 240px). Also resets `.dot-pulse::before/::after { left:0 }` |
| `.dot-pulse-blk-del`, `.invisible` | _delete-popup.scss | Import | Delete-button loader: `.dot-pulse-blk-del` is absolutely centred inside `.button-del`. `.invisible` hides the label text but keeps its width |
| `.render-blk` | _render-blk.scss | Import (62 pages) | Page root starts at opacity 0 with a 0.5s fade |
| `.render-blk.load` | styles.scss | Yes | opacity 1. Added by `customscript.js` `fadeout()` |
| `.render-blk.strip` | styles.scss | Yes | 40px top padding and a fixed 4px pink-400 strip at the top of the viewport |
| `.page-loading` | styles.scss | Yes | First-load state: `<div class="container" [class.page-loading]="flag">` with `<app-lottie-loader variant="overlay">` inside. Every other child stays laid out but is `visibility:hidden` with no transitions; min-height `max(360px, 100vh - 200px)` |
| `.page-load-wrap`, `.is-page-loading`, `.page-load-overlay` (`.is-leaving`), `.page-load-pager` (`.is-hidden`) | _page-load-overlay.scss | Import (table components only) | Pager-click loader: rows (`.mat-mdc-row`) fade out, overlay sits over them, pager is hidden. Driven by `page-load-overlay.ts` |
| `.loader-bar`, `.loader-progress`, `.loader-label` | styles.scss | Yes | 8px progress bar (pink-050 track), fill element, label to the right |
| `.progress`, `.progress-bar` | _index | Yes | Bootstrap progress recoloured (slate-500 track, sparkle bar) |
| `.is-processing` | styles.scss | Yes | 12px sparkle-300 "processing" text |
| `.song-upload`, `.song-uploading` (`.active`), `.active-btn-upload`, `.file-name`, `.upload-mb`, `.error-class` | styles.scss | Yes | Song upload drop zone (invisible full-size file input) and upload progress box |
| `loading-shimmer()` mixin | _mixins | Mixin | Shimmer overlay for loading boxes |

### Exact button-loader markup

Pattern A: the global one. `.active` goes on the wrapper, and the dots sit next to the button.

```html
<div class="button-loader-blk" [class.active]="isSaving">
  <button class="button" [disabled]="isSaving" (click)="save()">Save</button>
  <div class="dot-pulse-blk">
    <div class="dot-pulse"></div>
  </div>
</div>
```

Pattern B: needs `@use "/src/assets/components/button-loader" as *; @include emit-button-loader;`. Here `.active`
goes on the button, and the dots sit inside it.

```html
<div class="button-loader-blk">
  <button class="button" [ngClass]="{ active: isSaving }" [disabled]="isSaving">
    {{ !isSaving ? 'Save' : '' }}
    @if (isSaving) { <div class="dot-pulse-blk"><div class="dot-pulse"></div></div> }
  </button>
</div>
```

Pattern C: the delete button. Needs `emit-delete-popup`. See section 5.

---

## 5. Pop-ups and dialogs

| Class | File | Global? | What it does / markup |
|---|---|---|---|
| `.popup-blk` | card.scss | Yes | Full-screen fixed layer (slate-500 background, z-index 9999). Hidden by default with `scale(0)` and opacity 0. **`.active`** shows it (scale 1, opacity 1). Always in the DOM, toggled with `[ngClass]="show ? 'active' : ''"` |
| `.popup-blk-type1` | card.scss | Yes | Same as `.popup-blk` |
| `.popup-content` | card.scss | Yes | Centred dialog card: absolute 50%/50% translate, slate-700, padding 32, max-width 600, width 100%, radius 8 |
| `.popup-blk.type1 .popup-content` | card.scss | Yes | Pink-500 card with slate-500 text |
| `.popup-del-bg` | _delete-popup.scss | Import | Delete-confirm backdrop: fixed, inset 0, flex-centred, slate-500, z-index 9999. Usually rendered with `@if`, not toggled. Wraps a `.popup-content` |
| `.button-del`, `.dot-pulse-blk-del`, `.invisible` | _delete-popup.scss | Import | Confirm button with an in-place loader (see below) |
| `.md-modal`, `.md-show`, `.md-overlay`, `.md-content`, `.md-effect-1` | _form-modal.scss | Import | Older centred modal: `.md-modal` (50% wide, 320 to 630px, hidden) becomes visible with `.md-show`. The sibling `.md-overlay` after `.md-show` fades in (slate-050 at 27%). `.md-content` is slate-700 with padding 23px 16px. `.md-effect-1` adds a scale-up |
| `.ce-backdrop`, `.ce-panel` (both `.open`), `.ce-close`, `.ce-header`, `.ce-heading` | _slide-up-panel.scss | Import | Bottom slide-up panel. Markup: `.ce-backdrop` + `.ce-panel`, both toggled with `.open`. Inside: `a.circle-icon.close_icon.ce-close` and `.ce-header > h2.ce-heading` |
| `.reject-modal-overlay` | styles.scss | Yes | Fixed flex-centred overlay, #1e1e1e, z-index 9999 |
| `.fun-notify` / `.fun-notify-popup` | _index / styles.scss | Yes | Bottom toast (slate-700, max 500px) that slides up when `.active` |
| `.one-screen` | _index | Yes | Fixed full-viewport flex-centred layer |
| `.mob-message` / `.mob-site-hide` | _index | Yes | At 1200px and below: hides the site and shows a "use desktop" message |

`.popup-error-bg` / `.popup-content-error` (Music page delete modal) are page-local, not global.

### popup-blk structure (global; markup copied from a-support-detail / a-users-add)

```html
<div class="popup-blk" [ngClass]="showConfirm ? 'active' : ''">
  <div class="popup-content">
    <h2 class="pb-3 primary-color">Do you really want to close this ticket?</h2>
    <p>{{ item.name }}</p>
    <div class="d-flex align-items-center justify-content-start">
      <button class="button mr-4" (click)="confirm()">Yes, go ahead!</button>
      <a href="javascript:void(0);" class="quaternary" (click)="cancel()">No, cancel</a>
    </div>
  </div>
</div>
```

### Delete popup (needs `@use "/src/assets/components/delete-popup" as *; @include emit-delete-popup;`)

```html
@if (showPopup) {
  <div class="popup-del-bg">
    <div class="popup-content">
      <h2 class="pb-3 primary-color">Disconnect this account?</h2>
      <p>...</p>
      <div class="d-flex align-items-center justify-content-start">
        <div class="button-loader-blk">
          <button class="button-del mr-4" [ngClass]="{ active: busy }" [disabled]="busy" (click)="confirm()">
            <span [ngClass]="{ invisible: busy }">Yes, disconnect</span>
            @if (busy) {
              <div class="dot-pulse-blk-del"><div class="dot-pulse"></div></div>
            }
          </button>
        </div>
        <a href="javascript:void(0);" class="quaternary" (click)="close()">Cancel</a>
      </div>
    </div>
  </div>
}
```

---

## 6. Cards and panels

| Class | File | What it does | Notes |
|---|---|---|---|
| `.cards` | card.scss | Card: flex column, padding 48, full height. The **second definition wins**: pink-100 background `!important`, radius 12 `!important` | `.cards.clickable` (pointer). `.cards.v1` (padding 80; 40 below 767px). `.cards.light-pink`. `a.cards:hover` slate-800 (beaten by the `!important` background). Inner `.tile-header`, `.tile-nav-icon` (24px arrow with -5px block margins), `h6` slate-400 |
| `.dashboard .cards` | _index | slate-500 background (also beaten by the `!important`) | |
| `.album-card` | card.scss | 178px square album tile, alternating pink-050 / pink-300 on odd/even, h4 clamped to 3 lines | 165px at 576px and below. `.album-card.hover-anim` |
| `.cover-upload`, `.cover-upload-icon` | card.scss | Upload block with a slate-600 bleed background | Stacks at 1024px and below |
| `.leaderboard` | leaderboard.scss | Flex row card (slate-600, radius 16, padding 16, sparkle h4) | `.active`: yellow #F8E814. `a.leaderboard:hover` slate-800 |
| `.link-account` | leaderboard.scss + styles.scss | Account list row (top border slate-400, padding 20px 0). Hover slides the `i` arrow and colours `.circle-icon` pink-100 | `h4` inside is weight 700 |
| `.artist-card`, `.artist-card-info` | styles.scss | Artist/contributor row (#1a1a1a, radius 12, padding 16px 20px) | |
| `.mike-circle`, `.artist-whole` (`.active`), `.artist-delete-btn`, `.artist-detail`, `.headingArtist` | _form-artist-blocks(-with-delete) | Import. Artist list blocks in upload forms | |
| `.sample-name-box` (`.active`) | _form-sample-name-box(-narrow) | Import. Side info box (slate-600, radius 16) that fades in | |
| `.chip-style` | _index | slate-600 pill (radius 16) | |
| `.dark-bg` | _index | slate-600 background | |
| `.pagination-blk`, `.pagination-arrows .arrow(.active)` | _index | Pagination bar (slate-600, radius 4) with 48px round arrows | |
| `.right-nav` | _index | Right column: 363px from 1200px up | |
| `.panel-*` (`.panel-mb-16/24/32`, `.panel-subtitle`, `.panel-section-title`, `.panel-field .panel-label / .panel-input`, `.panel-hint-text`, `.panel-heading`, `.panel-button-gap`) | styles.scss | Light (#dbd7d8 / #070606) form panel, used in the right slide-in panel | `.panel-input.panel-role-select__trigger` adds a chevron |

---

## 7. Dropdowns and menus

| Class | File | Global? | What it does / markup |
|---|---|---|---|
| `.action-menu-wrapper` | action-dropdown.scss | Yes | Relative 40px-high wrapper |
| `.kebab-trigger-btn` | action-dropdown.scss | Yes | 40px round slate-900 kebab button. `.is-open` / hover slate-800. SVG `.dots-icon` with `.dot` circles filled sparkle |
| `.dropdown-backdrop` | action-dropdown.scss | Yes | Fixed inset-0 click-catcher (z 999) |
| `.action-dropdown` | action-dropdown.scss | Yes | 186px slate-900 menu (radius 12, shadow), absolute under the trigger and right-aligned. Hidden until **`.open`** (fade and scale). Items: `.dropdown-item` (button: 12px, 700, hover pink-200) with `.item-icon-wrap > img.item-icon.in-st` + `img.item-icon.ac-st` (icon swaps on hover). `.divider` is a 1px slate-400 line |
| `.dropdown-box` / `.dropdown-box-blk` | _index | Yes | Older absolute dropdown list (slate-700, radius 20), `display:none` by default |
| `.year-drop-down` / `.year-drop-down-blk` | _index | Yes | Light dropdown list (slate-050, radius 5) |
| `.search-dropdown` (in `.search-input-wrapper`) | styles.scss | Yes | Light autocomplete list (#dbd7d8, max-height 140) |
| `.panel-role-select` + `__options`, `__search`, `__empty`, `__option(.active)` | styles.scss | Yes | Light custom select with a sticky search box |
| `.amplify-menu` | styles.scss | Yes | `mat-menu` panelClass: fits content width, 12px Manrope, slate-500 items, radius 8 |
| `.account-nav-menu` | styles.scss | Yes | `mat-menu` panelClass: slate-700 panel, 12px / 700 items |
| `.th-brands-menu` | styles.scss | Yes | `mat-menu` panelClass: 260 to 300px wide, no shadow |
| `.th-label-wrap` (+ `.th-select-chevron`), `.th-label-btn` | _compact-select.scss | Import | Compact native `<select>` (slate-700, 32px, radius 6, min-width 164) with an overlaid chevron |
| `.floating-dropdown` | _form-floating-dropdown | Import | Form autocomplete list (whitesmoke, hidden by default) |
| `.subgenre`, `.addNew`, `.subGenrelist1`, `.deleteSubGenre`, `.active1` | _form-subgenre(-alt) | Import | Genre/subgenre list |
| `.bottom-menus`, `.bottom-menus-con` | menu.scss | Yes | Fixed 68px left sidebar shell (slate-700) |
| `.ham`, `.ham-line`, `.ham.close-menu` | header.scss | Yes | Hamburger icon (visible at 1024px and below) that animates to an X |
| `.header-menus` | header.scss | Yes | Header link list (50px gaps) |
| `.search-blk`, `.search-box`, `.search-btn` | _index | Yes | 356px pill search (sparkle border, radius 45) |

---

## 8. Forms

| Class | File | Global? | What it does |
|---|---|---|---|
| `.floating-blk` | form/form.scss | Yes | Field wrapper (margin-bottom 32). `.err` makes the border error-600 and shows `.field-error`, `.error-alert` and `.floating-input-error`. `.active .floating-input.active` adds a sparkle glow |
| `.floating-row` | form.scss | Yes | Relative full-width row |
| `.floating-label` | form.scss | Yes | Label (slate-100 `!important`, slate-500 background) |
| `.floating-input` | form.scss | Yes | Input: transparent, 1px slate-400 border, radius 8, padding 10px 14px, slate-050 text, margin-top 6 |
| `.floating-input-error` | form.scss | Yes | Hidden error line, shown by `.err` |
| `.field-message` (`.active`, `.animate`) | form.scss | Yes | Animated helper text (12px #97898D) |
| `.field-decription` | form.scss | Yes | Static field description (11px #97898D). Note the spelling |
| `.field-error` | form.scss | Yes | Error text (error-600), shown by `.err` |
| `.help`, `.calender-icon`, `.error-alert` | form.scss | Yes | Icons absolutely placed at the right of the input |
| `.floating-icon` (`.active` swaps `.initialic` / `.nextic`) | form.scss | Yes | Input icon |
| `.floating-error-pop` | form.scss | Yes | Red error bubble with an arrow, left of the field |
| `.sm-form-fields .floating-blk` | form.scss | Yes | max-width 309 |
| `.dropdown-blk` + `.arrow-btn` | form.scss | Yes | Native-select wrapper with a non-clickable arrow. `select.floating-input` gets pointer |
| `.input-date` (`.date-box`) | form.scss | Yes | Date input whose picker indicator covers the whole field |
| `.checkboxradio-row`, `.checkboxradio-label`, `.checkboxradio-item`, `.checkboxradio-invisible` | form/checkboxradio.scss | Yes | Custom checkbox: hide `input.checkboxradio-item` (`.checkboxradio-invisible`) and put a `label.checkboxradio-label` after it. 32px box, animated tick. Disabled: opacity 0.5 |
| `.checkbox-grid-label`, `.checkbox-grid-item`, `.checkbox-grid-invisible` | checkboxradio.scss | Yes | Same idea, 20px box |
| `.cbx-wrap` > `input.inp-cbx` + `label.cbx > span (box with svg) + span (text)` | components/checkbox.scss | Yes | Animated SVG-tick checkbox (16px, sparkle-300 fill when checked) |
| `.role-radio`, `.role-radio-label`, `.role-title`, `.role-desc` | styles.scss | Yes | Radio with title and description (light panel) |
| `[type=radio]` custom radios | _form-radio(-alt) | Import | Sets global-looking radio styles inside that component |
| `.artist-section [tooltip]`, `.contributors` | _form-artist-tooltips | Import | Artist/contributor field sections with the `[tooltip]` bubble |
| `.artist-display-field` (`--active` / `--inactive`), `.artist-display-input--disabled`, `.artist-list`, `.artist-add-btn-wrapper`, `.artist-section-wrapper`, `.display-artist`, `.display-hint-text`, `.placeholder-content`, `.section-intro` | styles.scss | Yes | Artist display field on the upload forms (570px column) |
| `.section-error-msg` | _index | Yes | error-600 block message (max-width 570) |
| `.error-border` | styles.scss | Yes | 1px #EF4444 border `!important` |
| `.password-length`, `#signUpbtnEye` | styles.scss | Yes | Sign-up password field |
| `.mat-form-class`, `.search-input-class` | styles.scss | Yes | Table search field (min-width 420) |
| `.iagree-bottom-blk`, `.iagree-bottom-blk-con` | signup.scss | Yes | Fixed agreement bar and the in-flow spacer that reserves its height |
| autofill reset | form.scss, styles.scss, _index `.ping-bg` | Yes | Keeps autofilled inputs dark |

---

## 9. Tabs and tables

| Class | File | Global? | What it does |
|---|---|---|---|
| `.sl-tabs`, `.sl-tab` (`.active`, `[disabled]`) | tab.scss | Yes | Current tab bar used by `app-tab-nav`: 16px gap, margin-bottom 40, pink-200 active underline that scales in |
| `.tab-nav__badge`, `.tab-nav__dot` | tab.scss | Yes | Count badge and 5px sparkle dot on a tab |
| `.tab-btns` / `.tab-btns1` | tab.scss | Yes | Older underline tabs (`li`, sparkle, `.active` pink-100). Underline position comes from `--active-line` / `--active-width` |
| `.tab-con` / `.tab-con1` (`.active`) | tab.scss | Yes | Tab panes, shown when `.active` |
| `.tab-nav1`, `.tab__btns` | tab.scss | Yes | Pill segmented control (sparkle track, sliding slate pill) |
| `.tab-nav .button.active` | tab.scss | Yes | CMS tab buttons |
| `table th/td`, `.mat-mdc-header-cell/.mat-mdc-cell/.mat-mdc-row` | styles.scss | Yes | All table text 12px, slate-050, Manrope, weight 400. Headers 700. Row line-height 20 |
| `.accordion-table-wrapper ...` | styles.scss | Yes | Same font rules for the accordion table |
| `.sublabel`, `h6` in headers | styles.scss | Yes | slate-100, weight 400 (except `.subtext`) |
| `table a`, `.mat-mdc-cell a` | styles.scss | Yes | sparkle-500, hover pink-100 |
| `.mat-mdc-header-row` | styles.scss | Yes | 45px tall. `.mat-sort-header-arrow` hidden |
| `.mdc-data-table__row:last-child .mat-mdc-cell` | styles.scss | Yes | Bottom border slate-400 |
| `.current-active-sort-field`, `.selected-class`, `.white-text-force` | styles.scss | Yes | Sort header helpers |
| `.title`, `.title1`, `.uploadedOn`, `.title-channel`, `.date_nowrap`, `.ellipsis`, `.video-info`, `.icon-container`, `.status-txt` | styles.scss | Yes | Cell helpers |
| `.store-name-cell`, `.store-chevron`, `.chevron-spacer`, `.store-child-row`, `.child-store-name`, `.store-row-link` | styles.scss | Yes | Store-variant accordion rows |
| `.table-width`, `.mat-elevation-zX` | styles.scss | Yes | At 875px and below: tighter cell padding, table bleed |
| `.storie-table` (`.v1`, `.cms-table`, `td.deactive`) | table.scss | Yes | Older plain table. The first cell sticks on small screens |
| `.scroll-table-blk` | table.scss | Yes | Horizontal-scroll wrapper. UI_GUIDELINES calls it `.scroll-table`, but the global class is `.scroll-table-blk` |
| `.data-table`, `.data-table-blk` | table.scss | Yes | Dashboard table with 24px bleed scroll |
| `.sensex.up` / `.sensex.down` | table.scss | Yes | Up/down change pill |
| `.tag-style` | _index | Yes | Status pill (pink-100, radius 24). `.tag-style.outline` + one status class: `inflight`, `pending`/`medium` (#f8e814), `approved`/`processing` (#3b82f6), `draft`/`error` (pink-500), `live`/`uploaded`/`high` (sparkle-500), `limited` (#f59e0b; the second rule beats #f97316), `queued` (#10b981), `cancelled`/`rejected`/`low` (#ef4444), `offline` (slate-200), `scheduled` (#fbbf24). `.dot` adds the coloured dot. `.slim` gives padding 2px 8px |
| `.draft` (`.v1`), `.draftv1` (`.v1`) | _index | Yes | Small status chips |
| `.progress-indicatore` (`li.com`, `li.current`) | _index | Yes | Step indicator |
| `.pagi` (`li a.active`, `.white-text`) | _index | Yes | 40px round page numbers |
| `.sp-acc`, `.sp-acc-head`, `.sp-acc-chevron`, `.sp-acc-title`, `.sp-acc-count`, `.sp-acc-all`, `.sp-acc-collapse(-inner)`, `.sp-acc-row` (`.is-open`, `.is-disabled`) | _check-accordion | Import | Checkbox accordion (groups of 4 checkboxes per row) |
| `.bg-chart-css` (`.active`), `.apexcharts-*` overrides | styles.scss | Yes | Chart toggles and ApexCharts tooltip font |

---

## 10. Layout and spacing utilities

**Bootstrap 4 utilities** (`m*/p*-0..5` = 0/4/8/16/24/48, `d-flex`, `justify-content-*`, `align-items-*`,
`row`, `col-*`, `w-100`, `text-*`...) are all global. **Override:** `.py-2` sets `padding-top: 11px !important`
in styles.scss (the bottom stays 8px).

**Custom spacing classes (global).**

| Class | Value | File | Notes |
|---|---|---|---|
| `.mt-32` | margin-top 32 `!important` | styles.scss | On grid |
| `.mt-40` | margin-top 40 | _index + styles.scss (`!important`) | On grid |
| `.mt-56` | margin-top 56 | _index | On grid |
| `.mb-32` | margin-bottom 32 | _index | On grid. Title row → content |
| `.mb-40` | margin-bottom 40 | _index + styles.scss (`!important`) | On grid |
| `.mb-56` | 56 | _index | On grid |
| `.mb-64` | 64 | _index | On grid |
| `.mb-80` | 80 `!important` | _index | On grid |
| `.mb-45`, `.mb-50`, `.mb-60`, `.mb-70` | 45/50/60/70 | _index | Legacy, off grid. Don't use |
| `.pb-32`, `.pb-56` | padding-bottom 32/56 | _index | |
| `.panel-mb-16/24/32` | margin-bottom | styles.scss | Panel forms |
| `.marginTop-css` | margin-top 8 `!important` | styles.scss | |
| `.panel-button-gap` | gap 16, margin-top 12 | styles.scss | |

There are **no** `.mt-8`, `.mt-16`, `.mt-24`, `.mb-8`, `.mb-16` or `.mb-24` classes. Use Bootstrap `*-2/3/4`.

**Layout.**

| Class | File | What it does |
|---|---|---|
| `.container` | _index (+ Bootstrap) | Side padding 24. From 1500px: max-width 1128, padding 30 |
| `.container-maxWidth` / `.mid-container` / `.small-container` | _index | max-width 816 / 891 / 634 |
| `.main-bk` | menu.scss | margin-left 68 (sidebar), margin-top 32. At 991px and below its `.container` is centred (max 991) |
| `body :has(> main):has(> footer)` | page-layout.scss | Sticky footer: page root is at least 100vh, `main` grows. Keep `<main>` and `<footer>` as direct children of the root div |
| `footer` | footer.scss | padding-top 120 `!important`, bottom 36 (+ the h5's 20 = 56). Adds 96 when a `.grouped-btn` (or `.popit-player.show`) is present |
| `.css-footer` | styles.scss | In-content copyright: padding-bottom 60, margin-top 120 `!important` |
| `.small-grid` | _index | 8px gutters for `[class*=col]` |
| `.row` / `[class*=col-]` | menu.scss | At 991px and below: 12px gutters |
| `.page-heading-blk` | _index | Page heading block (margin-bottom 32, h1 padding-bottom 8) |
| `.brudcums` | _index | Breadcrumb margin-bottom 4 (spelling as in code) |
| `.only-tab` / `.only-desk` | menu.scss | Hidden from 1025px up / hidden at 991px and below |
| `.w-60` / `.w-40` / `.w-69` | styles.scss / _index | flex:1 / 300px fixed / 69% |
| `.heading_img` | _index | Full width, 196px from 768px up |
| `.earnings-sec` | dashboard.scss | Flex alignment, max 200px from 768px |
| `.line-seperator` | _index | 1px slate-400 rule, margin 56px 0 |
| `.downwards` | _index | rotate(180deg) |
| `.opacity-0`, `.zIndex` (z 0) | styles.scss | |
| `.sortable-drag` | leaderboard.scss | opacity 0 while dragging |
| `html.clips-editor-open` | styles.scss | Locks page scroll while the Clips editor is open |

---

## 11. Text and typography

**Element defaults (global, `_index`).** `body`: slate-500 background, slate-050 text, 12px / 22px, Manrope 400.
`p`: padding-bottom 30 (a `ul` right after it pulls up 20). All margins and padding reset on
`h1`-`h6`, `p`, `ul`, `li`, `blockquote`. `li`: no bullets. Note: UI_GUIDELINES says the page background is
slate-900, but the body is actually slate-500 (#231F20).

| Element | Size / line-height | Weight | Colour |
|---|---|---|---|
| `h1` | 20 / 32, padding-bottom 15 | 600 `!important` | pink-050 |
| `h2` | 16 / 24 | 700 `!important` | pink-050 |
| `h3` | 14 / 22 | 700 | inherit |
| `h4` | 12 / 22 | 700 | inherit |
| `h5`, `.h5-style` | 10 / 16, letter-spacing 0.3 | 400 | |
| `h6`, `.h6` | 11 / 16 | 400 | |

| Class | File | What it does / when to use | Notes |
|---|---|---|---|
| `.primary-heading` | _index | slate-050, max-width 700. Page title: `h1.primary-heading` | Usually with `pb-0 mb-0` in the title row |
| `.primary-color` | _index | slate-050. Section heading `h2.primary-color`, popup titles | |
| `.subtext` | styles.scss | slate-200 `!important`. Muted helper / empty-state text, usually `h6.subtext` | Beats table header colours |
| `.grey-color` | _index | slate-100 `!important` | |
| `.red-txt` | _index (error-600) and styles.scss (`#ef4444 !important`, weight 400) | Error/negative text. **The styles.scss rule wins: #EF4444** | |
| `.green-txt` | _index (sparkle-500) and styles.scss (slate-050 `!important` + pointer; hover pink-100 except on `th`) | **Effectively white clickable text now, not green** | Name is misleading |
| `.white-txt` | styles.scss | slate-050 `!important` | |
| `.l-pink` / `.l-red` | _index | pink-050 / pink-100 | |
| `.headingV2` | styles.scss | slate-050, 500, Manrope | |
| `.headingArtist` | styles.scss (+ form partials) | slate-050. Section intro paragraph | `.headingArtist.interConFont` max-width 685 (`_index`). UI_GUIDELINES says 712 |
| `.section-decription` | styles.scss | slate-400 description | Spelling as in code |
| `.section-intro` | styles.scss | slate-100, 12px, max-width 570, line-height 1.5 | |
| `.number-style` | card.scss | 24 / 32, weight 800, letter-spacing -1.2. Big tile numbers | |
| `.bold` | card.scss | 700 (+ `align-items: baseline !important`) | |
| `.medium` | card.scss | 500 `!important` | Clashes with the `.tag-style.outline.medium` status class |
| `.small-text` | card.scss | margin-left 2 | |
| `.gb-err`, `.err-bg h2`, `.err-bg .errv2` | _index | Error page text (14px, error-600) | |
| `.red-bg` / `.success_msg` (hidden by default) / `.success_msg1` | _index | Error / success banners (error-600 or sparkle background, slate text) | Prefer `app-inline-status-message` |
| `.breadcrumb_label` | _index | Small sparkle label chip | |
| `.normal-ul li` | _index | 4px dot bullets | |
| `.dot` | _index | Pink-500 4px dot before the text | Name also used for the kebab SVG circles |
| `.ping-bg`, `.ping-bg-green` | _index | Pink-500 page section with slate text (and its buttons/inputs restyled) | |

---

## 12. Tooltips and help text

| Class | File | Global? | What it does |
|---|---|---|---|
| `.css-helpText` | _help-text.scss | Import | Teal (sparkle-300) help box: 14px/500 text, radius 10, padding 20px 32px, arrow at the bottom right (39px). margin-bottom -20 |
| `.css-helpTextAvg` | _help-text.scss | Import | Same, without the negative margin; arrow at 85px |
| `.align-help-text-right` | _help-text.scss | Import | Positions the help box absolutely at the bottom right (max-width 390) |
| `.css-tootltip1` | _copy-tooltip.scss | Import | "Copied!" bubble (sparkle-300, radius 6) with a left arrow. Spelling as in code |
| `.artist-section [tooltip]` | _form-artist-tooltips.scss | Import | Attribute tooltip (`content: attr(tooltip)`), sparkle-300 bubble, radius 16 |
| `.ce-tip` (`--on`) | styles.scss | Yes | Fixed body-level tooltip for the `[ceTip]` directive (Clips Editor 2.0): #070606 at 97%, 11px, shown instantly with `.ce-tip--on` |
| `.sample-name-box` | _form-sample-name-box | Import | Side info box (see Cards) |

---

## 13. Other

| Class / rule | File | Notes |
|---|---|---|
| `.file-upload`, `input[type=file]` button | _index | Pointer cursor |
| `.mat-expansion-panel-content` | _index | Manrope `!important` |
| `.mat-focus-indicator` | styles.scss | `position: static` |
| `.delete-icon-none.disabled` | _index | opacity 0.5 |
| `.mob-message`, `.mob-site-hide` | _index | Small-screen block (at 1200px and below) |
| `.bottom-nav hr`, `hr` | _index | hr pink-100; sparkle inside `.bottom-nav` |
| `.css-store-icon` (18px), `.css-foundee-icon` (20px) | styles.scss | Footer icons |
| `iframe` | _index | width 100% |
| `img` | _index | max-width 100% |
| `.mat-sort-header-arrow` | styles.scss | Hidden |
| Font Awesome `.fa`, Line Awesome `.la/.las` | assets/css | Icon fonts (global) |

---

## 14. UI_GUIDELINES.md summary (repo root)

1. **Spacing**: multiples of 8 only (8/16/24/32/40/48/56/64). 4px only for tight inline icon↔text gaps.
2. **Radius**: 4px on every new surface (cards, wells, inputs, popups, chips, table containers). Only circles (50%) are exempt.
   Legacy exceptions to leave alone and not copy: tile cards 12px, `.cards` 16px, buttons 8px.
3. **Build from existing components**: page shell + `app-product-details` fed a 2-D `sections` array
   (`tile`, `chart`, `table`, `accordion`, `tabs`, `text`, `subHeading`, `player`...). Write custom markup only when nothing fits.
4. **Variables**: tokens only from `_variables.scss`. No hard-coded hex that has a token. Lists variables that **do not exist**:
   `$tetiary`, `$dark-color*`, `$green`, `$background`, `$menu-bg`, `$border`, `$light-white`, `$active`, `$radius-*`.
   No flex mixins: use Bootstrap `d-flex`.
5. **Typography**: Manrope. Page title `h1.primary-heading` (20/32/600), section `h2.primary-color` (16/24/700), `h3` 14/22,
   `h4` 12/22, `h6` 11/16 (`h6.subtext` muted), `.number-style` 24/32/800.
6. **Grid / rhythm**: `.container` 24px sides. `main` top 32. Title row → content 32 (`.mb-32`). Section → section 48.
   h2 → content 16, h2 → intro 8, intro → content 16. Tile gutter 24, card padding 24. Table cell 16×24 (header 12×24).
   Buttons in a row 16 apart. Stacked fields 24 apart. Shared components already carry their own bottom spacing, so don't add margins.
7. **Breakpoint**: Bootstrap 4.6 breakpoints. Check the page at 991px and below with no horizontal page scroll (tables scroll inside their wrapper).
8. **Buttons**: `.button` (primary sparkle), `.button.secondary` (outline), `.button.tertiary` (Guide / quiet), `.quaternary`
   (text link), `.disabled`.
9. **Page shell**: `div.render-blk > app-iconheader + main.main-bk > .container + footer.main-bk > .container.mt-5.pt-5 > app-iconfooter`.
   `<main>` and `<footer>` must be direct children of the root.
10. **SCSS rules**: start from no page SCSS. Reuse `src/assets/components/` partials (don't copy them). No inline `style=`.
    `::ng-deep` only scoped under a page class. Spacing classes `.mb-45/50/60/70` are legacy.
11. **States**: loading skeleton (`app-shrimmer-loader`), empty (`h6.subtext`), error (`app-inline-status-message`).

**Where UI_GUIDELINES no longer matches the code**

1. It says to import partials with `@import`. They now need `@use` + `@include emit-*`.
2. It says the page background is slate-900. The body is actually slate-500.
3. It says `.scroll-table`. The class is `.scroll-table-blk`.
4. It says global menu overrides live in `menu.scss`. The `mat-menu` overrides (`.amplify-menu`, `.account-nav-menu`) are in `styles.scss`.
5. It gives the `.headingArtist.interConFont` max-width as 712. The code has 685.

---

## Counts per group

| Group | Entries (rows) |
|---|---|
| Variables | 47 named variables (4 font, 10 size, 6 pink, 10 slate, 7 sparkle, 2 error, 7 chart, 1 track) + 3 webfont + 7 partial-local |
| Mixins and functions | 29 mixins (incl. `emit-*` groups as 2 rows) + 3 functions |
| Buttons and links | 27 |
| Busy / loader states | 14 |
| Pop-ups and dialogs | 11 |
| Cards and panels | 13 |
| Dropdowns and menus | 18 |
| Forms | 27 |
| Tabs and tables | 27 |
| Layout and spacing | 13 spacing + 19 layout |
| Text and typography | 6 elements + 27 classes |
| Tooltips and help text | 7 |
| Other | 11 |
