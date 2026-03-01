/* eslint-disable node/no-missing-require, node/no-unpublished-require */
const rule = require("../../../lib/rules/defaultArguments");
const { RuleTester } = require("eslint");
const tsParser = require("@typescript-eslint/parser");
const { ARGUMENT_ERROR_MESSAGE } = require("../../../lib/consts")

const aliasOptions = [
  {
    alias: '@'
  }
];

const ruleTester = new RuleTester({
  languageOptions: {
    parser: tsParser,
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: { jsx: true }
    }
  }
});

ruleTester.run("defaultArguments", rule, {
  valid: [
    // comonents
    {
      code: `
          <>
            <RefreshButton variant="secondary" buttonName="Update" buttonNameInProgress="Updating..." buttonVariant="outline" />
            <ChecksFilters isActive={false} />
            <CheckTable isActive={false} />
            <EditKeys modalDisplay="secondDisplay" />
            <ParamBlock scrollMaxHeight="200px" />
            <Attachment fileNameMaxWidth={200} />
            <AppAdvertisingForm action="Edit" />
            <CommentTableModal isScroll={true} />
            <ScoreChangesForm action="Edit" />
            <VacationForm action="Edit" />
            <AppModal as="section" isShowCheckbox={false} isShowRemove={true} variant="custom" />
            <NicheCell isShowCheckbox={true} />
            <NicheForm action="Edit" />
            <ParamAppListModal isNextStepAvailable={false} />
            <ParamAppModal as="section" isShowCheckbox={false} isShowRemove={true} variant="custom" />
            <ParamKeyForm action="Edit" />
            <BasicFormPush isEditingMode={true} />
            <FinalForm appsInfo={[{ id: 1 }]} />
            <KeywordsTableBody selectedKeywords={['a']} />
            <KeywordsTableRow selectedKeywords={['b']} />
            <AddGeoForm isShowErrorBlock={false} />
            <DateInput excludeDates={[new Date()]} />
            <PushInfoBlockGroup variant="other" />
            <BasicForm isShowFormResult={true} isEditingMode={true} />
            <CommentForm isShowFormResult={true} />
            <ContentFormList isShowFormResult={true} isEditingMode={true} />
            <ImagesProgressBar isTabActive={true} />
            <LinksForm isShowFormResult={true} isEditingMode={true} />
            <StepWrapper isShowActionsBlock={true} />
            <TechTaskForm isShowFormResult={true} />
            <Alert isShowCloseButton={false} variant="info" />
            <AppTitle variant="large" />
            <Attribute as="span" attrVariant="sm" shape="circle" fontColor="secondary" isCloseButton={true} isButtonRole={true} />
            <Avatar size="50px" titleMarginLeft="10px" borderRadius="5px" alignItems="flex-start" variant="circle" type="text" titleSize="textLg" titleColor="secondary" subtitleColor="base100" titleWeight="bold" subtitleSize="textMd" noImgTextSize="textLg" noImgTextColor="base100" noImgTextBackgroundColor="red" disabled={true} isShowTitle={false} isShowSubtitle={false} isSubtitleAsLink={true} isShowLinkTooltip={true} isShowBorder={false} />
            <Button as="a" variant="secondary" size="lg" />
            <Card as="article" cardVariant="other" appName="Test" isShowMiniChart={false} chartParamName="Other" />
            <CardMetricPush as="div" appName="Test" buttonVariant="primary" secondButtonVariant="secondary" />
            <BarChart isMinLimitMode={true} lowerTooltipBottom="-300px" />
            <Chart variant="secondary" isShowMinMaxMarkers={false} isShowParamKeys={true} YAxisTickCount={5} />
            <ChartTooltip variant="tooltip" lowerTooltipBottom="-300px" isMinLimitMode={true} />
            <TooltipItem variant="tooltip" dotColor="blue" />
            <Diagram direction="horizontal" width="50%" minHeight="200px" topCount={3} marginBottomHeader="16px" showContentMaxHeight={100} />
            <DonutBar size={150} innerRadius={40} cornerRadius={2} isShowCurrency={true} isShowTotalValue={true} />
            <DonutTooltip tooltipBottom="30px" />
            <Legend size="lg" direction="vertical" />
            <LegendItem size="lg" nameMaxWidth={300} />
            <Checkbox variant="lg" isCheckboxWithImage={true} containerWidth="100px" containerBackground="blue" />
            <CircleLoading percentage={50} radius={10} outlineWidth={3} animationDuration={400} loaderColor="red" loaderBackgroundColor="blue" isShowPadding={false} variant="secondary" borderOuterColor="green" borderInnerColor="yellow" />
            <ComplexIcon backgroundBorderRadius="10px" zIndexIconBackground={0} backgroundColor="red" />
            <CustomHeader excludeDates={[new Date()]} />
            <DatePickerComp isShowActionButtons={false} allowSameDates={false} minDate={new Date(2020,1,1)} maxDate={new Date(2025,1,1)} isNoMinDate={true} isNoMaxDate={true} dateFormat="MM/dd/yyyy" yearItemNumber={5} showMonthYearPicker={true} excludeDates={[new Date()]} />
            <DatesFilter showMonthYearPicker={true} />
            <DeleteItem isConfirmInput={true} deleteButtonName="Remove" cancelButtonName="Abort" isRevertButtons={true} deleteButtonVariant="primary" cancelButtonVariant="secondary" hasCancelButton={false} hasDeleteButton={false} />
            <Description variant="success" appearance="secondary" />
            <Divider backgroundColor="red" />
            <ErrorContent message="Error" isShowButton={true} buttonName="Retry" alertIcon={<InfoIcon />} variant="secondary" />
            <FileUpload isDisabled={true} title="File" />
            <Filter />
            <FilterButton isShowAddButton={false} isShowResetAllButton={true} />
            <FilterOption />
            <FilterPopover multiple={true} variant="lg" attributeVariant="secondary" mode="light" width="200px" selectContentWidth="300px" isReorderSelectedToTop={false} isShowActionButton={true} actionButtonName="OK" isLoading={true} dynamicOptionsId="123" hasNextPage={true} />
            <FiltersCountButton size="md" />
            <FlagIcon size="32px" isShowCountry={false} />
            <Footer />
            <HighlightedText />
            <Image height="200px" width="100px" borderRadius="8px" variant="full" alt="image" isShowLoader={false} isShowBorder={true} textOnImageVariant="textSm" textOnImageColor="base100" textOnImageWeight="normal" />
            <ImageContainer />
            <ImageLoader height="200px" width="100px" borderRadius="8px" />
            <InfoBlock isShowPeriod={true} variant="warning" />
            <InfoText />
            <InitialFrame isDisabled={true} />
            <Input isNoBorder={true} variant="lg" />
            <Label labelColor="blue" />
            <Layout />
            <LoadingApp />
            <LoadingModal firstSkeletonHeight="60px" lastSkeletonHeight="50px" />
            <LoadingNotification />
            <LoadingPage variant="secondary" />
            <Modal variant="secondary" overlayColor="black" modalHeaderVariant="secondDisplay" isContentAsChildrenOverlay={true} isShowCloseButton={false} closeButtonSize="32px" closeButtonVariant="iconLg" isShowCloseButtonFullScreen={true} isShowActionButtonFullScreen={true} actionButtonImage={<DownloadIcon />} headerPaddingTop="16px" headerPaddingBottom="16px" imgModalContentBottom="200px" isScroll={true} isNextPageExists={true} onPointerDownOutside={handleClick} zIndexOverlay={80} zIndexContent={90} backgroundVariant="secondary" isDisableAutoFocus={true} />
            <MultiSelect multiple={true} portal={true} allVariantValue="some" variant="lg" attributeVariant="secondary" mode="light" isShowCloseAllOptions={true} width="200px" dynamicOptionsId="123" hasNextPage={true} />
            <Navbar isSidebarOpen={false} />
            <NavbarItem isSubMenuItem={true} as="div" />
            <OptionCheckbox />
            <Page variant="default" />
            <PageCardTitle isActionsButton={true} />
            <PageTitle />
            <Pagination perPage={20} variant="small" />
            <Parameters isShowCurrency={false} isShowPercent={true} isShowMainParamColor={true} variant="secondary" />
            <PeriodButton />
            <Popup sideOffset={5} alignOffset={5} align="start" avoidCollisions={false} />
            <Progress baseColor="blue" variant="secondary" isPassed={true} isCurrent={true} height="12px" max={50} isShowLabels={false} value={25} width="50%" size="lg" isCanBeClicked={true} />
            <RadioGroup variant="lg" mode="light" />
            <Rating direction="rtl" emptySymbol={<StarEmpty />} fractions={2} fullSymbol={<StarFull />} placeholderSymbol={<StarPlaceholder />} quiet={true} readonly={true} start={1} step={2} stop={10} />
            <RatingPrimitive />
            <RatingSymbol />
            <ReadMore showContentMaxHeight={200} defaultOpen={true} isShowSeeMoreButton={false} marginTopButton="20px" isShowChevronIcon={true} />
            <Scroll maxHeight="200px" maxWidth="200px" variant="secondary" mode="light" isShowVerticalScroll={false} isShowHorizontalScroll={false} />
            <Select variant="lg" mode="light" />
            <Skeleton containerFlex={false} />
            <Slider initialModalSlide={2} sliderPadding="10px" isAutoAr={true} />
            <StepsForm saveButtonName="Submit" />
            <Table isHasModalOrHeadSticky={false} isShowBorder={true} isAllRowsDark={true} />
            <TableBarHeader attrFontColor="secondary" isShowBorder={true} />
            <TableBar isShowBorder={true} isShowBorderRadius={true} isShowInlineBorder={true} />
            <TableMain as="div" isTableGrid={true} isScroll={true} isNoPagination={true} scrollVariant="other" scrollMarginLeft="100px" />
            <TableRow as="div" isTableGrid={true} isNoBorder={true} isShowRadiusWithBorder={true} isShowInlineBorder={true} isShowHeadCellWithTopBorderAndRadius={true} />
            <TableHeadCell width="200px" contentPosition="contentLeft" as="td" isSticky={false} />
            <TableCell variant="secondary" width="200px" contentPosition="contentLeft" isWrapContent={true} isOverflowVisible={true} />
            <TableEmpty message="Not found" hint="Try again" alertIcon={<FaceFrown />} />
            <TableHeader isTableGrid={true} contentPosition="contentLeft" isSticky={false} />
            <Tabs size="lg" />
            <Textarea isErrorWithoutMessage={true} minHeight={200} mode="light" preventResize={true} />
            <Toggle variant="lg" />
            <TooltipComp variant="secondary" backgroundColor="blue" isShowArrow={false} />
            <Typography variant="textLg" fontWeight="bold" fontColor="secondary" />
            <UserForm action="Edit" />
            <VerticalContainer backgroundColor="blue" justifyContent="flex-start" padding="20px" />
          </>
        `,
    },
    // hooks
    {
      code: `
          useDetailedStatChart("app-789", "Daily MRR");
          useDebounce(1000);
          useGetMaxContentSize(10, 20, 30, 40, 50);
      `
    },
    // functions
    {
      code: `
        getFakeChartData("Custom Param", new Date(2024, 0, 1));
        capitalizeWordAt(2, 3);
        convertHexToRgbAlpha(25);
        convertStringFromServer(true);
        getPastDate(true);
        getFutureDate(true);
        convertDateStringToFormatSting("MM/dd/yyyy");
        getMonthStartEndDate("MM/dd/yyyy");
        formatCurrencyWithSpace(1, 3, true);
        getCssVariableValue("--background", "#f0f0f0", 80);
        getDonutDataError({ custom: "error message" });
        getRandomColors(15, 25, 50, "other-seed");
        measureTextWidth("14px Arial");
        mergeUniqueOptions([1, 2, 3], [4, 5]);
        splitFileName("archive.tar.gz", 12, 16, 5);
      `
    },
    {
      code: `capitalizeWordAt("text", 0, 5);`,
    },
    {
      code: `const result = mergeUniqueOptions([], next);`,
    },
  ],

  invalid: [
    {
      code: `
      useGetMaxContentSize('someValue', 0)
      `,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }],
    },
    {
      code: `useDetailedStatChart("appId", "Total MRR");`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `getFakeChartData("something", "Total MRR");`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
      ]
    },
    {
      code: `capitalizeWordAt("text", 0, 1);`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
      ]
    },
    {
      code: `convertHexToRgbAlpha("#fff", 10);`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `convertStringFromServer("some", false);`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `getPastDate(null, false);`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `getFutureDate(null, false);`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `convertDateStringToFormatSting("2023-01-01", "yyyy-MM-dd");`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `getMonthStartEndDate("2023-01-01", "yyyy-MM-dd");`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `formatCurrencyWithSpace(100, 0, 2, false);`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `getCssVariableValue("--color", document.body, 0);`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `getDonutDataError({}, {});`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `getRandomColors(5, 10, 30, "default-seed");`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
      ]
    },
    {
      code: `measureTextWidth("some text", "12px Inter");`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `mergeUniqueOptions([]);`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `splitFileName("file.txt", 10, 14, 4);`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
      ]
    },
    {
      code: `<RefreshButton variant="dashboard" buttonName="Refresh" buttonNameInProgress="Data refresh in progress" buttonVariant="primary" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<ChecksFilters isActive="true" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<CheckTable isActive="true" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<EditKeys modalDisplay="firstDisplay" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<ParamBlock scrollMaxHeight="144px" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<Attachment fileNameMaxWidth={186} />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<AppAdvertisingForm action="Create" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<CommentTableModal isScroll="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<ScoreChangesForm action="Create" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<VacationForm action="Create" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<AppModal variant="default" isShowCheckbox="true" isShowRemove="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<NicheCell isShowCheckbox="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<NicheForm action="Create" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<ParamAppListModal isNextStepAvailable="true" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<ParamAppModal variant="default" isShowCheckbox="true" isShowRemove="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<ParamKeyForm action="Create" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<BasicFormPush isEditingMode="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<FinalForm appsInfo={[]} />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<KeywordsTableBody selectedKeywords={[]} />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<KeywordsTableRow selectedKeywords={[]} />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<AddGeoForm isShowErrorBlock="true" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<DateInput excludeDates={[]} />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<PushInfoBlockGroup variant="pushBot" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<BasicForm isShowFormResult="false" isEditingMode="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<CommentForm isShowFormResult="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<ContentFormList isShowFormResult="false" isEditingMode="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<ImagesProgressBar isTabActive="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<LinksForm isShowFormResult="false" isEditingMode="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<StepWrapper isShowActionsBlock="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<TechTaskForm isShowFormResult="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<Alert variant="default" isShowCloseButton="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<AppTitle variant="small" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<Attribute as="div" attrVariant="lg" shape="square" fontColor="primary" isCloseButton="false" isButtonRole="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Avatar size="40px" titleMarginLeft="var(--spacing-lg)" borderRadius="var(--radius-sm)" alignItems="center" variant="square" type="image" titleSize="textSm" titleColor="primary" subtitleColor="base50" titleWeight="semibold" subtitleSize="textXs" noImgTextSize="textMd" noImgTextColor="base50" noImgTextBackgroundColor="var(--line-base-10)" disabled="false" isShowTitle="true" isShowSubtitle="true" isSubtitleAsLink="false" isShowLinkTooltip="false" isShowBorder="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Button as="button" variant="primary" size="xl" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Card as="div" cardVariant="appDashboard" appName="" isShowMiniChart="true" chartParamName="Total MRR" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<CardMetricPush as="article" appName="" buttonVariant="linkBlack" secondButtonVariant="link" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<BarChart isMinLimitMode="false" lowerTooltipBottom="-320px" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Chart variant="default" isShowMinMaxMarkers="true" isShowParamKeys="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
      ]
    },
    {
      code: `<ChartTooltip variant="chart" lowerTooltipBottom="-340px" isMinLimitMode="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TooltipItem variant="chart" dotColor="var(--color-root-secondary)" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Diagram direction="vertical" width="100%" minHeight="368px" topCount={5} marginBottomHeader="32px" showContentMaxHeight={164} />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<DonutBar size={200} innerRadius={60} cornerRadius={4} isShowCurrency="false" isShowTotalValue="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<DonutTooltip tooltipBottom="52px" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<Legend size="md" direction="horizontal" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<LegendItem size="md" nameMaxWidth={230} />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Checkbox variant="sm" isCheckboxWithImage="false" containerWidth="auto" containerBackground="transparent" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<CircleLoading percentage={25} radius={8} outlineWidth={2} animationDuration={300} loaderColor="'var(--root-base-0)'" loaderBackgroundColor="'rgb(255 255 255 / 50%)'" isShowPadding="true" variant="'default'" borderOuterColor="'var(--root-main-10)'" borderInnerColor="'var(--root-main-30)'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<ComplexIcon backgroundBorderRadius="'initial'" zIndexIconBackground="-1" backgroundColor="'transparent'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<CustomHeader excludeDates={[]} />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<DatePickerComp isShowActionButtons="true" allowSameDates="true" minDate={MIN_DATE} isNoMinDate="false" isNoMaxDate="false" dateFormat="'dd/MM/yyyy'" yearItemNumber={8} showMonthYearPicker="false" excludeDates={[]} />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
      ]
    },
    {
      code: `<DatesFilter showMonthYearPicker="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<DeleteItem isConfirmInput="false" deleteButtonName="'Delete'" cancelButtonName="'Cancel'" isRevertButtons="false" deleteButtonVariant="'destructiveGhost'" cancelButtonVariant="'primary'" hasCancelButton="true" hasDeleteButton="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Description variant="'error'" appearance="'default'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Divider backgroundColor="'var(--root-base-30)'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<ErrorContent message="'Something went wrong'" isShowButton="false" buttonName="'Repeat the request'" alertIcon={<AlertCircle width="24px" height="24px" />} variant="'default'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<FileUpload isDisabled="false" title="'Content'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<FilterButton isShowAddButton="true" isShowResetAllButton="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<FilterPopover
multiple="false"
variant="'md'"
attributeVariant="'default'"
mode="'dark'"
width="'100%'"
selectContentWidth="'352px'"
isReorderSelectedToTop="true"
isShowActionButton={false}
actionButtonName="'Apply'"
isLoading="false"
dynamicOptionsId={''}
hasNextPage="false"
/>`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<FiltersCountButton size="'lg'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]

    },
    {
      code: `<FlagIcon size="'24px'" isShowCountry="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Image
height="'132px'"
width="'60px'"
borderRadius="'4px'"
variant="'mini'"
 alt="''"
  isShowLoader="true"
  isShowBorder="false"
  textOnImageVariant="'textXxs'"
  textOnImageColor="'base0'"
  textOnImageWeight="'bold'"
  />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<ImageLoader height="'132px'" width="'60px'" borderRadius="'4px'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<InfoBlock isShowPeriod="false" variant="'info'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<InitialFrame isDisabled="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]

    },
    {
      code: `<Input isNoBorder="false" variant="'sm'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Label labelColor="'var(--icon-base-50)'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]

    },
    {
      code: `<LoadingModal firstSkeletonHeight="'56px'" lastSkeletonHeight="'44px'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<LoadingPage variant="'default'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]

    },
    {
      code: `<Modal variant="'default'" overlayColor="'gray'" modalHeaderVariant="'firstDisplay'" isContentAsChildrenOverlay="false" isShowCloseButton="true" closeButtonSize="'24px'" closeButtonVariant="'iconMd'" isShowCloseButtonFullScreen="false" isShowActionButtonFullScreen="false" actionButtonImage={<DownloadIcon width="24px" height="24px" />} headerPaddingTop="'24px'" headerPaddingBottom="'24px'" imgModalContentBottom="'104px'" isScroll="false" isNextPageExists="false" onPointerDownOutside={onClickButtonWhenModalOpen} zIndexOverlay={90} zIndexContent={100} backgroundVariant="'default'" isDisableAutoFocus="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<MultiSelect multiple="false" portal="false" allVariantValue="'all'" variant="'md'" attributeVariant="'default'" mode="'dark'" isShowCloseAllOptions="false" width="'100%'" dynamicOptionsId="''" hasNextPage="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Navbar isSidebarOpen="true" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]

    },
    {
      code: `<NavbarItem isSubMenuItem="false" as="'li'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Page variant="'sidebar'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]

    },
    {
      code: `<PageCardTitle isActionsButton="false" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]

    },
    {
      code: `<Pagination perPage={10} variant="'large'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Parameters isShowCurrency="true" isShowPercent="false" isShowMainParamColor="false" variant="'default'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Popup sideOffset={10} alignOffset={10} align="'end'" avoidCollisions="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Progress baseColor="'var(--light-main)'" variant="'default'" isPassed="false" isCurrent="false" height="'8px'" max={100} isShowLabels="true" value={0} width="'100%'" size="'md'" isCanBeClicked="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<RadioGroup variant="'sm'" mode="'dark'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<Rating direction="'ltr'" emptySymbol={<Star width="19px" height="19px" color="var(--bg-base-20)" />} fractions={1} fullSymbol={<Star width="19px" height="19px" color="var(--icon-service-warning-40)" />} placeholderSymbol={<Star width="19px" height="19px" color="var(--icon-service-warning-40)" />} quiet="false" readonly="false" start={0} step={1} stop={5} />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]

    },
    {
      code: `<ReadMore showContentMaxHeight={102} defaultOpen="false" isShowSeeMoreButton="true" marginTopButton="'var(--spacing-xs)'" isShowChevronIcon="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Scroll maxHeight="'100%'" maxWidth="'100%'" variant="'default'" mode="'default'" isShowVerticalScroll="true" isShowHorizontalScroll="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Select variant="'md'" mode="'dark'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Skeleton containerFlex="true" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<Slider initialModalSlide={1} sliderPadding="'0 56px var(--swiper-modal-padding-bottom)'" isAutoAr="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<StepsForm saveButtonName="'Save'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<Table isHasModalOrHeadSticky="true" isShowBorder="false" isAllRowsDark="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableBarHeader attrFontColor="'rootMain'" isShowBorder="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableBar isShowBorder="false" isShowBorderRadius="false" isShowInlineBorder="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableMain as="'table'" isTableGrid="false" isScroll="false" isNoPagination="false" scrollVariant="'appsScroll'" scrollMarginLeft="'274px'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableHead as="'thead'" isTableGrid="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableBody as="'tbody'" isTableGrid="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableRow as="'tr'" isTableGrid="false" isNoBorder="false" isShowRadiusWithBorder="false" isShowInlineBorder="false" isShowHeadCellWithTopBorderAndRadius="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableHeadCell width="'auto'" contentPosition="'contentCenter'" as="'th'" isSticky="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableCell variant="'default'" width="'auto'" contentPosition="'contentCenter'" isWrapContent="false" isOverflowVisible="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableEmpty message="'Nothing was found for your request'" hint="'Check if the data entered is correct and try again'" alertIcon={<FaceFrown width="24px" height="24px" />} />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<TableHeader isTableGrid="false" contentPosition="'contentCenter'" isSticky="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Tabs size="'md'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<Textarea isErrorWithoutMessage="false" minHeight={128} mode="'dark'" preventResize="false" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Toggle variant="'sm'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<TooltipComp variant="'default'" backgroundColor="'var(--icon-base-primary)'" isShowArrow="true" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<Typography variant="'textMd'" fontWeight="'regular'" fontColor="'primary'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    },
    {
      code: `<UserForm action="'Create'" />`,
      errors: [{ message: ARGUMENT_ERROR_MESSAGE }]
    },
    {
      code: `<VerticalContainer backgroundColor="'var(--root-base-10)'" justifyContent="'center'" padding="'100px 50px 0'" />`,
      errors: [
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE },
        { message: ARGUMENT_ERROR_MESSAGE }
      ]
    }
  ],
});
