const ARGUMENT_ERROR_MESSAGE = 'Cannot pass an argument with the same value as its default initializer'

const DEFAULT_INTIALIZE_ARGUMENTS = {
    "useDetailedStatChart": [null, "'Total MRR'"],
    "RefreshButton": {
        "variant": "dashboard",
        "buttonName": "Refresh",
        "buttonNameInProgress": "Data refresh in progress",
        "buttonVariant": "primary"
    },
    "ChecksFilters": {
        "isActive": "true"
    },
    "CheckTable": {
        "isActive": "true"
    },
    "EditKeys": {
        "modalDisplay": "firstDisplay"
    },
    "ParamBlock": {
        "scrollMaxHeight": "144px"
    },
    "Attachment": {
        "fileNameMaxWidth": "186"
    },
    "AppAdvertisingForm": {
        "action": "Create"
    },
    "CommentTableModal": {
        "isScroll": "false"
    },
    "ScoreChangesForm": {
        "action": "Create"
    },
    "VacationForm": {
        "action": "Create"
    },
    "AppModal": {
        "as": "div",
        "isShowCheckbox": "true",
        "isShowRemove": "false",
        "variant": "default"
    },
    "NicheCell": {
        "isShowCheckbox": "false"
    },
    "NicheForm": {
        "action": "Create"
    },
    "ParamAppListModal": {
        "isNextStepAvailable": "true"
    },
    "ParamAppModal": {
        "as": "div",
        "isShowCheckbox": "true",
        "isShowRemove": "false",
        "variant": "default"
    },
    "ParamKeyForm": {
        "action": "Create"
    },
    "BasicFormPush": {
        "isEditingMode": "false"
    },
    "FinalForm": {
        "appsInfo": "[]"
    },
    "KeywordsTableBody": {
        "selectedKeywords": "[]"
    },
    "KeywordsTableRow": {
        "selectedKeywords": "[]"
    },
    "AddGeoForm": {
        "isShowErrorBlock": "true"
    },
    "DateInput": {
        "excludeDates": "[]"
    },
    "usePushBotsFilters": {
        "isArchivePage": "false"
    },
    "PushInfoBlockGroup": {
        "variant": "pushBot"
    },
    "BasicForm": {
        "isShowFormResult": "false",
        "isEditingMode": "false"
    },
    "CommentForm": {
        "isShowFormResult": "false"
    },
    "ContentFormList": {
        "isShowFormResult": "false",
        "isEditingMode": "false"
    },
    "ImagesProgressBar": {
        "isTabActive": "false"
    },
    "LinksForm": {
        "isShowFormResult": "false",
        "isEditingMode": "false"
    },
    "StepWrapper": {
        "isShowActionsBlock": "false"
    },
    "TechTaskForm": {
        "isShowFormResult": "false"
    },
    "Alert": {
        "isShowCloseButton": "true",
        "variant": "default"
    },
    "AppTitle": {
        "variant": "small"
    },
    "Attribute": {
        "as": "div",
        "attrVariant": "lg",
        "shape": "square",
        "fontColor": "primary",
        "isCloseButton": "false",
        "isButtonRole": "false"
    },
    "Avatar": {
        "size": "40px",
        "titleMarginLeft": "var(--spacing-lg)",
        "borderRadius": "var(--radius-sm)",
        "alignItems": "center",
        "variant": "square",
        "type": "image",
        "titleSize": "textSm",
        "titleColor": "primary",
        "subtitleColor": "base50",
        "titleWeight": "semibold",
        "subtitleSize": "textXs",
        "noImgTextSize": "textMd",
        "noImgTextColor": "base50",
        "noImgTextBackgroundColor": "var(--line-base-10)",
        "disabled": "false",
        "isShowTitle": "true",
        "isShowSubtitle": "true",
        "isSubtitleAsLink": "false",
        "isShowLinkTooltip": "false",
        "isShowBorder": "true"
    },
    "Button": {
        "as": "button",
        "variant": "primary",
        "size": "xl"
    },
    "Card": {
        "as": "div",
        "cardVariant": "appDashboard",
        "appName": "",
        "isShowMiniChart": "true",
        "chartParamName": "Total MRR"
    },
    "CardMetricPush": {
        "as": "article",
        "appName": "",
        "buttonVariant": "linkBlack",
        "secondButtonVariant": "link"
    },
    "BarChart": {
        "isMinLimitMode": "false",
        "lowerTooltipBottom": "-320px"
    },
    "Chart": {
        "variant": "default",
        "isShowMinMaxMarkers": "true",
        "isShowParamKeys": "false",
        "YAxisTickCount": "YAXIS_DASHBOARD_CHARTS_TICK_COUNT"
    },
    "ChartTooltip": {
        "variant": "chart",
        "lowerTooltipBottom": "-340px",
        "isMinLimitMode": "false"
    },
    "TooltipItem": {
        "variant": "chart",
        "dotColor": "var(--color-root-secondary)"
    },
    "Diagram": {
        "direction": "vertical",
        "width": "100%",
        "minHeight": "368px",
        "topCount": "5",
        "marginBottomHeader": "32px",
        "showContentMaxHeight": "164"
    },
    "DonutBar": {
        "size": "200",
        "innerRadius": "60",
        "cornerRadius": "4",
        "isShowCurrency": "false",
        "isShowTotalValue": "false"
    },
    "DonutTooltip": {
        "tooltipBottom": "52px"
    },
    "Legend": {
        "size": "md",
        "direction": "horizontal"
    },
    "LegendItem": {
        "size": "md",
        "nameMaxWidth": "230"
    },
    "Checkbox": {
        "variant": "sm",
        "isCheckboxWithImage": "false",
        "containerWidth": "auto",
        "containerBackground": "transparent"
    },
    "CircleLoading": {
        "percentage": "25",
        "radius": "8",
        "outlineWidth": "2",
        "animationDuration": "300",
        "loaderColor": "'var(--root-base-0)'",
        "loaderBackgroundColor": "'rgb(255 255 255 / 50%)'",
        "isShowPadding": "true",
        "variant": "'default'",
        "borderOuterColor": "'var(--root-main-10)'",
        "borderInnerColor": "'var(--root-main-30)'"
    },
    "ComplexIcon": {
        "backgroundBorderRadius": "'initial'",
        "zIndexIconBackground": "-1",
        "backgroundColor": "'transparent'"
    },
    "CustomHeader": {
        "excludeDates": "[]"
    },
    "DatePickerComp": {
        "isShowActionButtons": "true",
        "allowSameDates": "true",
        "minDate": "MIN_DATE",
        "maxDate": "new Date()",
        "isNoMinDate": "false",
        "isNoMaxDate": "false",
        "dateFormat": "'dd/MM/yyyy'",
        "yearItemNumber": "8",
        "showMonthYearPicker": "false",
        "excludeDates": "[]"
    },
    "DatesFilter": {
        "showMonthYearPicker": "false"
    },
    "DeleteItem": {
        "isConfirmInput": "false",
        "deleteButtonName": "'Delete'",
        "cancelButtonName": "'Cancel'",
        "isRevertButtons": "false",
        "deleteButtonVariant": "'destructiveGhost'",
        "cancelButtonVariant": "'primary'",
        "hasCancelButton": "true",
        "hasDeleteButton": "true"
    },
    "Description": {
        "variant": "'error'",
        "appearance": "'default'"
    },
    "Divider": {
        "backgroundColor": "'var(--root-base-30)'"
    },
    "ErrorContent": {
        "message": "'Something went wrong'",
        "isShowButton": "false",
        "buttonName": "'Repeat the request'",
        "alertIcon": `<AlertCircle width="24px" height="24px" />`,
        "variant": "'default'"
    },
    "FileUpload": {
        "isDisabled": "false",
        "title": "'Content'"
    },
    "FilterButton": {
        "isShowAddButton": "true",
        "isShowResetAllButton": "false"
    },
    "FilterPopover": {
        "multiple": "false",
        "variant": "'md'",
        "attributeVariant": "'default'",
        "mode": "'dark'",
        "width": "'100%'",
        "selectContentWidth": "'352px'",
        "isReorderSelectedToTop": "true",
        "isShowActionButton": "false",
        "actionButtonName": "'Apply'",
        "isLoading": "false",
        "dynamicOptionsId": "''",
        "hasNextPage": "false"
    },
    "FiltersCountButton": {
        "size": "'lg'"
    },
    "FlagIcon": {
        "size": "'24px'",
        "isShowCountry": "true"
    },
    "Image": {
        "height": "'132px'",
        "width": "'60px'",
        "borderRadius": "'4px'",
        "variant": "'mini'",
        "alt": "''",
        "isShowLoader": "true",
        "isShowBorder": "false",
        "textOnImageVariant": "'textXxs'",
        "textOnImageColor": "'base0'",
        "textOnImageWeight": "'bold'"
    },
    "ImageLoader": {
        "height": "'132px'",
        "width": "'60px'",
        "borderRadius": "'4px'"
    },
    "InfoBlock": {
        "isShowPeriod": "false",
        "variant": "'info'"
    },
    "InitialFrame": {
        "isDisabled": "false"
    },
    "Input": {
        "isNoBorder": "false",
        "variant": "'sm'"
    },
    "Label": {
        "labelColor": "'var(--icon-base-50)'"
    },
    "LoadingModal": {
        "firstSkeletonHeight": "'56px'",
        "lastSkeletonHeight": "'44px'"
    },
    "LoadingPage": {
        "variant": "'default'"
    },
    "Modal": {
        "variant": "'default'",
        "overlayColor": "'gray'",
        "modalHeaderVariant": "'firstDisplay'",
        "isContentAsChildrenOverlay": "false",
        "isShowCloseButton": "true",
        "closeButtonSize": "'24px'",
        "closeButtonVariant": "'iconMd'",
        "isShowCloseButtonFullScreen": "false",
        "isShowActionButtonFullScreen": "false",
        "actionButtonImage": `<DownloadIcon width="24px" height="24px" />`,
        "headerPaddingTop": "'24px'",
        "headerPaddingBottom": "'24px'",
        "imgModalContentBottom": "'104px'",
        "isScroll": "false",
        "isNextPageExists": "false",
        "onPointerDownOutside": "onClickButtonWhenModalOpen",
        "zIndexOverlay": "90",
        "zIndexContent": "100",
        "backgroundVariant": "'default'",
        "isDisableAutoFocus": "false"
    },
    "MultiSelect": {
        "multiple": "false",
        "portal": "false",
        "allVariantValue": "'all'",
        "variant": "'md'",
        "attributeVariant": "'default'",
        "mode": "'dark'",
        "isShowCloseAllOptions": "false",
        "width": "'100%'",
        "dynamicOptionsId": "''",
        "hasNextPage": "false"
    },
    "Navbar": {
        "isSidebarOpen": "true"
    },
    "NavbarItem": {
        "isSubMenuItem": "false",
        "as": "'li'"
    },
    "Page": {
        "variant": "'sidebar'"
    },
    "PageCardTitle": {
        "isActionsButton": "false"
    },
    "Pagination": {
        "perPage": "10",
        "variant": "'large'"
    },
    "Parameters": {
        "isShowCurrency": "true",
        "isShowPercent": "false",
        "isShowMainParamColor": "false",
        "variant": "'default'"
    },
    "Popup": {
        "sideOffset": "10",
        "alignOffset": "10",
        "align": "'end'",
        "avoidCollisions": "true"
    },
    "Progress": {
        "baseColor": "'var(--light-main)'",
        "variant": "'default'",
        "isPassed": "false",
        "isCurrent": "false",
        "height": "'8px'",
        "max": "100",
        "isShowLabels": "true",
        "value": "0",
        "width": "'100%'",
        "size": "'md'",
        "isCanBeClicked": "false"
    },
    "RadioGroup": {
        "variant": "'sm'",
        "mode": "'dark'"
    },
    "Rating": {
        "direction": "'ltr'",
        "emptySymbol": `<Star width="19px" height="19px" color="var(--bg-base-20)" />`,
        "fractions": "1",
        "fullSymbol": `<Star width="19px" height="19px" color="var(--icon-service-warning-40)" />`,
        "placeholderSymbol": `<Star width="19px" height="19px" color="var(--icon-service-warning-40)" />`,
        "quiet": "false",
        "readonly": "false",
        "start": "0",
        "step": "1",
        "stop": "5"
    },
    "ReadMore": {
        "showContentMaxHeight": "102",
        "defaultOpen": "false",
        "isShowSeeMoreButton": "true",
        "marginTopButton": "'var(--spacing-xs)'",
        "isShowChevronIcon": "false"
    },
    "Scroll": {
        "maxHeight": "'100%'",
        "maxWidth": "'100%'",
        "variant": "'default'",
        "mode": "'default'",
        "isShowVerticalScroll": "true",
        "isShowHorizontalScroll": "true"
    },
    "Select": {
        "variant": "'md'",
        "mode": "'dark'"
    },
    "usePagination": {
        "siblings": "1"
    },
    "Skeleton": {
        "containerFlex": "true"
    },
    "Slider": {
        "initialModalSlide": "1",
        "sliderPadding": "'0 56px var(--swiper-modal-padding-bottom)'",
        "isAutoAr": "false"
    },
    "useStepsForm": {
        "saveButtonName": "'Save'"
    },
    "StepsForm": {
        "saveButtonName": "'Save'"
    },
    "Table": {
        "isHasModalOrHeadSticky": "true",
        "isShowBorder": "false",
        "isAllRowsDark": "false"
    },
    "TableBarHeader": {
        "attrFontColor": "'rootMain'",
        "isShowBorder": "false"
    },
    "TableBar": {
        "isShowBorder": "false",
        "isShowBorderRadius": "false",
        "isShowInlineBorder": "false"
    },
    "TableMain": {
        "as": "'table'",
        "isTableGrid": "false",
        "isScroll": "false",
        "isNoPagination": "false",
        "scrollVariant": "'appsScroll'",
        "scrollMarginLeft": "'274px'"
    },
    "TableHead": {
        "as": "'thead'",
        "isTableGrid": "false"
    },
    "TableBody": {
        "as": "'tbody'",
        "isTableGrid": "false"
    },
    "TableRow": {
        "as": "'tr'",
        "isTableGrid": "false",
        "isNoBorder": "false",
        "isShowRadiusWithBorder": "false",
        "isShowInlineBorder": "false",
        "isShowHeadCellWithTopBorderAndRadius": "false"
    },
    "TableHeadCell": {
        "width": "'auto'",
        "contentPosition": "'contentCenter'",
        "as": "'th'",
        "isSticky": "true"
    },
    "TableCell": {
        "variant": "'default'",
        "width": "'auto'",
        "contentPosition": "'contentCenter'",
        "isWrapContent": "false",
        "isOverflowVisible": "false"
    },
    "TableEmpty": {
        "message": "'Nothing was found for your request'",
        "hint": "'Check if the data entered is correct and try again'",
        "alertIcon": "<FaceFrown width=\"24px\" height=\"24px\" />"
    },
    "TableHeader": {
        "isTableGrid": "false",
        "contentPosition": "'contentCenter'",
        "isSticky": "true"
    },
    "Tabs": {
        "size": "'md'"
    },
    "Textarea": {
        "isErrorWithoutMessage": "false",
        "minHeight": "128",
        "mode": "'dark'",
        "preventResize": "false"
    },
    "Toggle": {
        "variant": "'sm'"
    },
    "TooltipComp": {
        "variant": "'default'",
        "backgroundColor": "'var(--icon-base-primary)'",
        "isShowArrow": "true"
    },
    "Typography": {
        "variant": "'textMd'",
        "fontWeight": "'regular'",
        "fontColor": "'primary'"
    },
    "UserForm": {
        "action": "'Create'"
    },
    "useTabsMonthFilter": {
        "monthsCount": "3",
        "isShowAllMonth": "false",
        "disabled": "false"
    },
    "useTabsSingleDayFilter": {
        "isFutureDays": "false",
        "disabled": "false"
    },
    "useChangeLetter": {
        "isLetterModal": "false"
    },
    "useCopyKeywords": {
        "isGroupCopy": "false"
    },
    "useDatePickerInput": {
        "inputMask": "{ mask: 'mm.yyyy', replacement: { m: /\\d/, y: /\\d/ } }",
        "formatInputStr": "'MM.yyyy'",
        "formatedDateStr": "'yyyy-MM-dd'",
        "excludeDates": "[]"
    },
    "useFakeLoading": {
        "increment": "10",
        "interval": "200",
        "maxFakeProgress": "95"
    },
    "useGetMaxContentSize": [null, "0", "0", "0", "0"],
    "useLazyLoadOnScroll": {
        "distanceToBlockEnd": "300"
    },
    "useParamAppScrollModal": {
        "action": "'Create'"
    },
    "useSearchValue": {
        "delay": "700"
    },
    "VerticalContainer": {
        "backgroundColor": "'var(--root-base-10)'",
        "justifyContent": "'center'",
        "padding": "'100px 50px 0'"
    },
    "generateDailyInstalls": {
        "isRandomOrder": "false"
    },
    "generateDonutData": {
        "minValue": "10",
        "maxValue": "100"
    },
    "getFakeChartData": [null, "'Total MRR'", "new Date(2025, 6, 15)"],
    "useDatePickerStories": {
        "isShowActionButtons": "true",
        "isOpenInitial": "true"
    },
    "capitalizeWordAt": [null, "0", "1"],
    "convertHexToRgbAlpha": [null, "10"],
    "convertStringFromServer": [null, "false"],
    "getPastDate": [null, "false"],
    "getFutureDate": [null, "false"],
    "convertDateStringToFormatSting": [null, "'yyyy-MM-dd'"],
    "getFromDate": {
        "notIncludeCurrentDay": "false",
        "formatStr": "'yyyy-MM-dd'"
    },
    "getMonthStartEndDate": [null, "'yyyy-MM-dd'"],
    "getToDate": {
        "notIncludeCurrentDay": "false",
        "formatStr": "'yyyy-MM-dd'"
    },
    "fillMissingChartDates": {
        "chartData": "[]"
    },
    "formatCurrencyWithSpace": [null, "0", "2", "false"],
    "getCssVariableValue": [null, null, "0"],
    "getDonutDataError": [null, "{}"],
    "getLogoVariant": {
        "mode": "pages"
    },
    "getRandomColors": [null, null, "30", "default-seed"],
    "getTopDonutData": {
        "mode": "percent",
        "topCount": "5",
        "topPercent": "2",
        "remainingNameData": "Other"
    },
    "measureTextWidth": [null, "12px Inter"],
    "mergeUniqueOptions": ["[]", null],
    "getDatesFromStartToEnd": {
        "formatInputDate": "dd.MM.yyyy",
        "formatOutputDate": "dd.MM.yyyy"
    },
    "splitFileName": [null, null, "14", "4"]
}

module.exports = { ARGUMENT_ERROR_MESSAGE, DEFAULT_INTIALIZE_ARGUMENTS }
