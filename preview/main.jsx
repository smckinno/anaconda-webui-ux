import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@patternfly/react-core/dist/esm/components/Button/index.js";
import { Alert } from "@patternfly/react-core/dist/esm/components/Alert/index.js";
import { Checkbox } from "@patternfly/react-core/dist/esm/components/Checkbox/index.js";
import { SearchInput } from "@patternfly/react-core/dist/esm/components/SearchInput/index.js";
import { Tabs, Tab, TabTitleText } from "@patternfly/react-core/dist/esm/components/Tabs/index.js";
import { Title } from "@patternfly/react-core/dist/esm/components/Title/index.js";
import { Tooltip } from "@patternfly/react-core/dist/esm/components/Tooltip/index.js";
import { ToggleGroup, ToggleGroupItem } from "@patternfly/react-core/dist/esm/components/ToggleGroup/index.js";
import { Switch } from "@patternfly/react-core/dist/esm/components/Switch/index.js";
import { Card, CardBody, CardTitle } from "@patternfly/react-core/dist/esm/components/Card/index.js";
import { CardHeader } from "@patternfly/react-core/dist/esm/components/Card/CardHeader.js";
import { Form, FormGroup, FormHelperText } from "@patternfly/react-core/dist/esm/components/Form/index.js";
import { HelperText, HelperTextItem } from "@patternfly/react-core/dist/esm/components/HelperText/index.js";
import { Select, SelectGroup, SelectOption } from "@patternfly/react-core/dist/esm/components/Select/index.js";
import { TextInput } from "@patternfly/react-core/dist/esm/components/TextInput/index.js";
import { FileUpload } from "@patternfly/react-core/dist/esm/components/FileUpload/index.js";
import { Radio } from "@patternfly/react-core/dist/esm/components/Radio/index.js";
import { AngleDownIcon, ArrowRightIcon, EyeIcon, EyeSlashIcon, MinusCircleIcon, PlusCircleIcon, SearchIcon, TimesIcon } from "@patternfly/react-icons";
import RhUiCheckClipboardIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-check-clipboard-icon.js";
import RhUiCubesIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-cubes-icon.js";
import RhUiTemplateIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-template-icon.js";
import RhUiRegistryIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-registry-icon.js";
import RhUiTrashIcon from "@patternfly/react-icons/dist/esm/icons/rh-ui-trash-icon.js";
import SunIcon from "@patternfly/react-icons/dist/esm/icons/sun-icon.js";
import OutlinedMoonIcon from "@patternfly/react-icons/dist/esm/icons/outlined-moon-icon.js";
import { Wizard, WizardStep } from "@patternfly/react-core/dist/esm/components/Wizard/index.js";
import { Table, Thead, Tbody, Tr, Th, Td, TreeRowWrapper } from "@patternfly/react-table/dist/esm/components/Table/index.js";
import "@patternfly/patternfly/patternfly.css";
import "./preview.scss";

const RedhatIcon = () => (
    <svg viewBox="0 0 512 512" aria-hidden="true">
        <path fill="#151515" d="M113 179c-8 9-14 25-14 39 0 49 110 123 236 123 56 0 99-21 99-59 0-9-2-18-5-27-8 22-47 34-87 34-127 0-224-77-229-110Z" />
        <path fill="#e00" d="M341.52 285.56c33.65 0 82.34-6.94 82.34-47 .22-6.74.86-1.82-20.88-96.24-4.62-19.15-8.68-27.84-42.31-44.65-26.09-13.34-82.92-35.37-99.73-35.37-15.66 0-20.2 20.17-38.87 20.17-18 0-31.31-15.06-48.12-15.06-16.14 0-26.66 11-34.78 33.62-27.5 77.55-26.28 74.27-26.12 78.27 0 24.8 97.64 106.11 228.47 106.11M429 254.84c4.65 22 4.65 24.35 4.65 27.25 0 37.66-42.33 58.56-98 58.56-125.74.08-235.91-73.65-235.91-122.33a49.55 49.55 0 0 1 4.06-19.72C58.56 200.86 0 208.93 0 260.63c0 84.67 200.63 189 359.49 189 121.79 0 152.51-55.08 152.51-98.58 0-34.21-29.59-73.05-82.93-96.24" />
    </svg>
);

const stepContent = [
    { name: "Welcome", description: "Review the setup process and prepare to configure your system." },
    { name: "Network", description: "Configure the network connection this system will use." },
    { name: "Date and Time", description: "Set the time zone, date, and time for this system." },
    { name: "Create User Account", description: "Create the account you will use to sign in and administer the system." },
    { name: "Installation", description: "Choose the installation settings for Red Hat Enterprise Linux." },
    { name: "Software Content", description: "Select the software sources and content available to this system." },
    { name: "Storage", description: "Choose the disks and storage configuration for the installation." },
    { name: "Review", description: "Review your choices before beginning the installation." },
];

const archivedIterationIds = ["setup-step-6-grouped", "setup-step-6-columns", "setup-step-6-table"];

const getWizardStartIndex = (stepId, showSavedIterations) => {
    if (stepId === "setup-step-6-grouped") return 7;
    if (stepId === "setup-step-6-columns") return 8;
    if (stepId === "setup-step-6-table") return 9;
    const match = /^setup-step-(\d+)$/.exec(stepId);
    const baseIndex = match ? Number(match[1]) : 1;
    return showSavedIterations && baseIndex > 6 ? baseIndex + 3 : baseIndex;
};

const ThemeToggle = ({ theme, setTheme, isCompact = false }) => <ToggleGroup
    aria-label="Choose appearance"
    isCompact={isCompact}
>
    <ToggleGroupItem
        buttonId={isCompact ? "wizard-theme-light" : "opening-theme-light"}
        text="Light"
        isSelected={theme === "light"}
        onChange={() => setTheme("light")}
    />
    <ToggleGroupItem
        buttonId={isCompact ? "wizard-theme-dark" : "opening-theme-dark"}
        text="Dark"
        isSelected={theme === "dark"}
        onChange={() => setTheme("dark")}
    />
</ToggleGroup>;

const AppearanceSwitch = ({ theme, setTheme }) => <div className="appearance-switch">
    <SunIcon aria-hidden="true" />
    <Switch
        id="opening-appearance-switch"
        aria-label="Use dark appearance"
        isChecked={theme === "dark"}
        onChange={(_, isDark) => setTheme(isDark ? "dark" : "light")}
    />
    <OutlinedMoonIcon aria-hidden="true" />
</div>;

const languageOptions = [
    "English - United States",
    "English - Ireland",
    "French - Canada",
    "German - Switzerland",
    "Spanish - Puerto Rico",
    "Arabic - Saudi Arabia",
    "Chinese - China",
    "Chinese - Taiwan",
    "Czech - Czechia",
    "Danish - Denmark",
    "Dutch - Netherlands",
    "Finnish - Finland",
    "French - France",
    "German - Germany",
    "Italian - Italy",
    "Japanese - Japan",
    "Korean - South Korea",
    "Polish - Poland",
    "Portuguese - Brazil",
    "Swedish - Sweden",
];

const suggestedKeyboardOptions = ["English (US)", "de-qwerty"];
const specialtyKeyboardOptions = [
    "adnw", "Dvorak", "Colemak",
    "Arabic", "Chinese", "Czech", "Danish", "Dutch",
    "Finnish", "French (Canada)", "French (France)", "German",
    "Italian", "Japanese", "Korean", "Polish", "Portuguese (Brazil)", "Swedish",
];

const SearchableSetupSelect = ({ id, label, placeholder, value, onChange, groups }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState("");
    const visibleGroups = groups.map(group => ({
        ...group,
        options: group.options.filter(option => option.toLowerCase().includes(filter.toLowerCase())),
    })).filter(group => group.options.length);
    return <FormGroup label={label} isRequired fieldId={id} className="setup-select-group">
        <Select
            id={id}
            isOpen={isOpen}
            selected={value}
            maxMenuHeight="280px"
            isScrollable
            onOpenChange={setIsOpen}
            onSelect={(_, selected) => {
                onChange(selected);
                setFilter("");
                setIsOpen(false);
            }}
            toggle={toggleRef => <button ref={toggleRef} type="button" className="setup-select-toggle" aria-label={label} onClick={() => setIsOpen(current => !current)}>
                <span className={value ? "" : "setup-select-placeholder"}>{value || placeholder}</span>
                <AngleDownIcon aria-hidden="true" />
            </button>}
            shouldFocusToggleOnSelect
        >
            <div className="setup-select-search">
                <SearchIcon aria-hidden="true" />
                <TextInput aria-label={`Search ${label.toLowerCase()}`} placeholder="Search by name" value={filter} onChange={(_, nextFilter) => setFilter(nextFilter)} autoFocus />
            </div>
            {visibleGroups.map(group => group.label ? <SelectGroup key={group.label} label={group.label}>{group.options.map(option => <SelectOption key={option} value={option}>{option}</SelectOption>)}</SelectGroup> : group.options.map(option => <SelectOption key={option} value={option}>{option}</SelectOption>))}
            {!visibleGroups.length && <div className="setup-select-empty">No matches found.</div>}
        </Select>
    </FormGroup>;
};

const LanguageAndKeyboardContent = ({ language, keyboard, setLanguage, setKeyboard }) => <section className="language-keyboard-content" aria-labelledby="setup-step-1-title">
    <Title headingLevel="h1" size="2xl" id="setup-step-1-title">Welcome</Title>
    <p className="language-keyboard-description">Review the setup process and prepare to configure your system.</p>
    <Form>
        <SearchableSetupSelect id="setup-language" label="Language" placeholder="Select language" value={language} onChange={setLanguage} groups={[{ options: languageOptions }]} />
        <SearchableSetupSelect id="setup-keyboard" label="Keyboard" placeholder="Select keyboard" value={keyboard} onChange={setKeyboard} groups={[
            { label: "Suggested keyboards", options: suggestedKeyboardOptions },
            { label: "Specialty keyboards", options: specialtyKeyboardOptions },
        ]} />
    </Form>
</section>;

const describeTimeZone = (timeZone, date) => ["longOffset", "long"].map(timeZoneName => new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName }).formatToParts(date).find(part => part.type === "timeZoneName").value).join(" · ");

const TimeZoneSelect = ({ value, onChange, date }) => {
    const [isOpen, setIsOpen] = useState(false);
    return <Select
        isOpen={isOpen}
        selected={value}
        onOpenChange={setIsOpen}
        onSelect={(_, selected) => { onChange(selected); setIsOpen(false); }}
        toggle={toggleRef => <button ref={toggleRef} id="selected-time-zone" aria-label={`Selected time zone: ${value}`} type="button" className="date-time-zone-toggle" onClick={() => setIsOpen(current => !current)}>
            <span>{value}</span><AngleDownIcon aria-hidden="true" />
        </button>}
    >
        {["America/Denver", "America/Chicago", "America/Los_Angeles", "America/New_York", "UTC"].map(zone => <SelectOption key={zone} value={zone} description={describeTimeZone(zone, date)}>{zone}</SelectOption>)}
    </Select>;
};

const DateAndTimeContent = () => {
    const [clockMode, setClockMode] = useState("automatic");
    const [zoneMode, setZoneMode] = useState("manual");
    const [timeFormat, setTimeFormat] = useState("12");
    const [timeZone, setTimeZone] = useState("America/Denver");
    const [currentTime, setCurrentTime] = useState(() => new Date());
    const detectedTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    useEffect(() => {
        const interval = window.setInterval(() => setCurrentTime(new Date()), 1000);
        return () => window.clearInterval(interval);
    }, []);
    const displayDate = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(currentTime);
    const displayTime = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: timeFormat === "12" }).format(currentTime);
    return <section className="date-time-content" aria-labelledby="setup-step-3-title">
        <Title headingLevel="h1" size="2xl" id="setup-step-3-title">Date and Time</Title>
        <p className="date-time-description">Set date and time first, then choose a time zone below.</p>
        <section className="date-time-section" aria-labelledby="clock-settings-title">
            <Title headingLevel="h2" size="lg" id="clock-settings-title">Date and time</Title>
            <p>Choose how this device sets its clock.</p>
            <FormGroup label="Time format" fieldId="time-format" className="time-format-control">
                <ToggleGroup aria-label="Time format" isCompact>
                    <ToggleGroupItem buttonId="time-format-12" text="12-hour" isSelected={timeFormat === "12"} onChange={() => setTimeFormat("12")} />
                    <ToggleGroupItem buttonId="time-format-24" text="24-hour" isSelected={timeFormat === "24"} onChange={() => setTimeFormat("24")} />
                </ToggleGroup>
            </FormGroup>
            <div className="date-time-radios" role="radiogroup" aria-label="Date and time setting">
                <Radio id="clock-automatic" name="clock-mode" label="Automatic" isChecked={clockMode === "automatic"} onChange={() => setClockMode("automatic")} />
                <Radio id="clock-manual" name="clock-mode" label="Manual" isChecked={clockMode === "manual"} onChange={() => setClockMode("manual")} />
            </div>
            {clockMode === "automatic" ? <Alert isInline variant="success" title="Date and time automatically set">
                <p>Syncing date and time from network time servers.</p>
                <div className="current-date-time" aria-label="Current date and time">
                    <div><span>Current date</span><strong>{displayDate}</strong></div>
                    <div><span>Current time</span><strong>{displayTime}</strong></div>
                </div>
            </Alert> : <div className="date-time-manual-fields">
                <FormGroup label="Date" fieldId="manual-date"><TextInput id="manual-date" type="date" defaultValue="2026-11-11" /></FormGroup>
                <FormGroup label="Time" fieldId="manual-time"><TextInput id="manual-time" type="time" defaultValue={timeFormat === "24" ? "22:42" : "10:42"} /></FormGroup>
            </div>}
        </section>
        <section className="date-time-section time-zone-section" aria-labelledby="zone-settings-title">
            <Title headingLevel="h2" size="lg" id="zone-settings-title">Time zone</Title>
            <p>Choose a time zone automatically or select one yourself.</p>
            <div className="date-time-radios" role="radiogroup" aria-label="Time zone setting">
                <Radio id="zone-automatic" name="zone-mode" label="Automatic" isChecked={zoneMode === "automatic"} onChange={() => setZoneMode("automatic")} />
                <Radio id="zone-manual" name="zone-mode" label="Manual" isChecked={zoneMode === "manual"} onChange={() => setZoneMode("manual")} />
            </div>
            {zoneMode === "automatic" ? <Alert isInline variant="success" title="Time zone automatically set">
                <p>Using device location to select a time zone.</p>
                <div className="current-date-time current-time-zone" aria-label="Detected time zone"><div><span>Detected time zone</span><strong>{detectedTimeZone}</strong></div></div>
            </Alert> : <FormGroup label="Selected time zone" fieldId="selected-time-zone" className="time-zone-select"><TimeZoneSelect value={timeZone} onChange={setTimeZone} date={currentTime} /></FormGroup>}
        </section>
    </section>;
};

const ModeCard = ({ mode, selected, title, description, icon, onSelect }) => <Card
    isClickable
    isCompact
    className={`mode-card${selected ? " is-selected" : ""}`}
    role="button"
    tabIndex={0}
    aria-pressed={selected}
    onClick={() => onSelect(mode)}
    onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(mode);
        }
    }}
>
    <CardHeader>
        <CardTitle>
            <span className="mode-icon" aria-hidden="true">{icon}</span>
            {title}
        </CardTitle>
    </CardHeader>
    <CardBody>{description}</CardBody>
</Card>;

const SourceTypeSelect = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    return <Select
        isOpen={isOpen}
        selected={value}
        onOpenChange={setIsOpen}
        onSelect={(event, nextValue) => { onChange(nextValue); setIsOpen(false); }}
        toggle={toggleRef => <button ref={toggleRef} type="button" className="source-type-toggle">{value}<span aria-hidden="true">▾</span></button>}
    >
        <SelectOption value="Repository URL" />
        <SelectOption value="Base OS repository" />
        <SelectOption value="Local mirror" />
    </Select>;
};

const SourceRows = ({ rows, setRows, label, placeholder, allowAdd }) => <div className="source-editor">
    <div className="source-column-labels"><span>Source type</span><span>{label}</span><span aria-hidden="true" /></div>
    {rows.map((row, index) => <div className="source-row" key={row.id}>
        <SourceTypeSelect value={row.type} onChange={type => setRows(rows.map(item => item.id === row.id ? { ...item, type } : item))} />
        <TextInput aria-label={`${label} ${index + 1}`} value={row.value} placeholder={placeholder} onChange={(_, value) => setRows(rows.map(item => item.id === row.id ? { ...item, value } : item))} />
        <Button variant="plain" aria-label={`Remove ${label.toLowerCase()} ${index + 1}`} isDisabled={rows.length === 1 && !allowAdd} onClick={() => setRows(rows.filter(item => item.id !== row.id))}><MinusCircleIcon /></Button>
    </div>)}
    {allowAdd && <Button variant="link" icon={<PlusCircleIcon />} onClick={() => setRows([...rows, { id: Date.now(), type: "Repository URL", value: "" }])}>Add source</Button>}
</div>;

const InstallationContent = ({ mode, setMode }) => {
    const [packageSources, setPackageSources] = useState([{ id: 1, type: "Repository URL", value: "" }]);
    const [registry, setRegistry] = useState([{ id: 1, type: "Container registry", value: "" }]);
    const [authentication, setAuthentication] = useState("public");
    return <section className="installation-content" aria-labelledby="installation-config-title">
        <Title headingLevel="h1" size="xl" id="installation-config-title">Installation</Title>
        <p className="installation-description">Choose how software will be installed on this system.</p>
        <div className="mode-cards" role="group" aria-label="Installation mode">
            <ModeCard mode="package" selected={mode === "package"} icon={<RhUiTemplateIcon />} title="Package mode" description="Install a traditional Red Hat Enterprise Linux system from package repositories. You can add one or more software sources." onSelect={setMode} />
            <ModeCard mode="image" selected={mode === "image"} icon={<RhUiRegistryIcon />} title="Image mode" description="Deploy a bootable image from a container registry for an image-based, managed system." onSelect={setMode} />
        </div>
        {mode === "package" ? <Form className="source-form"><FormGroup label="Package sources" fieldId="package-sources">{<SourceRows rows={packageSources} setRows={setPackageSources} label="URL" placeholder="www.website.com" allowAdd />}</FormGroup></Form> : <Form className="source-form image-form">
            <FormGroup label="Registry image path" fieldId="registry-image-path"><TextInput id="registry-image-path" placeholder="registry.example.com/organization/image:tag" /></FormGroup>
            <FormGroup label="Authentication type" fieldId="authentication-type"><ToggleGroup aria-label="Authentication type"><ToggleGroupItem buttonId="auth-public" text="Public / No authentication" isSelected={authentication === "public"} onChange={() => setAuthentication("public")} /><ToggleGroupItem buttonId="auth-private" text="Private / Authentication required" isSelected={authentication === "private"} onChange={() => setAuthentication("private")} /></ToggleGroup></FormGroup>
            <div className="image-credentials">
                <FormGroup label="Username" fieldId="registry-username"><TextInput id="registry-username" isDisabled={authentication !== "private"} /></FormGroup>
                <FormGroup label="Password or personal access token (PAT)" fieldId="registry-password"><TextInput id="registry-password" type="password" isDisabled={authentication !== "private"} /></FormGroup>
            </div>
            <FormGroup label="Custom CA certificate (optional)" fieldId="custom-ca"><FileUpload id="custom-ca" type="text" filenamePlaceholder="Choose a .crt file" browseButtonText="Upload certificate" /></FormGroup>
        </Form>}
    </section>;
};

const environments = [
    { id: "fedora-cloud", name: "Fedora Cloud Server", description: "A server install with components needed to run in a cloud environment." },
    { id: "fedora-custom", name: "Fedora Custom Operating System", description: "Basic building block for a custom Fedora system." },
    { id: "fedora-server", name: "Fedora Server Edition", description: "An integrated, easier to manage server." },
    { id: "fedora-workstation", name: "Fedora Workstation", description: "A user-friendly desktop system for laptops and PCs." },
    { id: "kde-mobile", name: "KDE Plasma Mobile", description: "The KDE Plasma Mobile environment includes KDE Plasma Mobile and many Plasma Mobile applications." },
    { id: "kde-workspaces", name: "KDE Plasma Workspaces", description: "A highly configurable graphical interface with a panel, desktop, system icons, widgets, and KDE applications." },
    { id: "none", name: "None", description: "Continue without selecting a base environment." },
    { id: "xfce-desktop", name: "Xfce Desktop", description: "A lightweight desktop environment that works well on low-end machines." },
];

const getEnvironmentName = environment => environment && environment !== "none" ? environments.find(item => item.id === environment)?.name : undefined;
const getEnvironmentAddOns = environment => environment && environment !== "none" ? environmentAddOns[environment] || [] : [];

const environmentAddOns = {
    "fedora-custom": [
        { id: "guest-agents", name: "Guest Agents", description: "Agents used when running under a hypervisor." },
        { id: "networkmanager", name: "Common NetworkManager Submodules", description: "This group contains NetworkManager submodules that are commonly used, but may not be wanted in some streamlined configurations." },
        { id: "standard", name: "Standard", description: "Common set of utilities that extend the minimal installation." },
    ],
    "fedora-server": [
        { id: "guest-agents", name: "Guest Agents", description: "Agents used when running under a hypervisor." },
        { id: "networkmanager", name: "Common NetworkManager Submodules", description: "This group contains NetworkManager submodules that are commonly used, but may not be wanted in some streamlined configurations." },
        { id: "server-tools", name: "Server Tools", description: "Utilities for managing services, storage, and system administration." },
        { id: "web-server", name: "Web Server", description: "A ready to configure web server and related tools." },
    ],
    "fedora-workstation": [
        { id: "networkmanager", name: "Common NetworkManager Submodules", description: "This group contains NetworkManager submodules that are commonly used, but may not be wanted in some streamlined configurations." },
        { id: "development-tools", name: "Development Tools", description: "Compilers, debuggers, and build utilities for software development." },
        { id: "container-management", name: "Container Management", description: "Tools for building, running, and managing containers." },
        { id: "office-suite", name: "Office Suite and Productivity", description: "Applications for documents, spreadsheets, and presentations." },
    ],
    "fedora-cloud": [
        { id: "guest-agents", name: "Guest Agents", description: "Agents used when running under a hypervisor." },
        { id: "networkmanager", name: "Common NetworkManager Submodules", description: "This group contains NetworkManager submodules that are commonly used, but may not be wanted in some streamlined configurations." },
        { id: "virtualization-tools", name: "Virtualization Tools", description: "Tools to create, run, and administer virtual machines." },
        { id: "virtualization-platform", name: "Virtualization Platform", description: "Services for hosting virtual machines on this system." },
    ],
    "kde-mobile": [
        { id: "networkmanager", name: "Common NetworkManager Submodules", description: "This group contains NetworkManager submodules that are commonly used, but may not be wanted in some streamlined configurations." },
        { id: "mobile-applications", name: "Plasma Mobile Applications", description: "Applications and utilities designed for the Plasma Mobile environment." },
    ],
    "kde-workspaces": [
        { id: "networkmanager", name: "Common NetworkManager Submodules", description: "This group contains NetworkManager submodules that are commonly used, but may not be wanted in some streamlined configurations." },
        { id: "development-tools", name: "Development Tools", description: "Compilers, debuggers, and build utilities for software development." },
        { id: "office-suite", name: "Office Suite and Productivity", description: "Applications for documents, spreadsheets, and presentations." },
    ],
    "xfce-desktop": [
        { id: "networkmanager", name: "Common NetworkManager Submodules", description: "This group contains NetworkManager submodules that are commonly used, but may not be wanted in some streamlined configurations." },
        { id: "development-tools", name: "Development Tools", description: "Compilers, debuggers, and build utilities for software development." },
    ],
};

const generalAddOns = [
    { id: "3d-printing", name: "3D Printing", description: "3D printing software." },
    { id: "audio-production", name: "Audio Production", description: "Various tools for audio synthesis and music production." },
    { id: "authoring", name: "Authoring and Publishing", description: "These tools allow you to create documents in the DocBook format and convert them into HTML, PDF, Postscript, and text." },
];

const SearchSelect = ({ ariaLabel, placeholder, items, groups, selected, onSelect, isMulti = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState("");
    const matchesFilter = item => `${item.name} ${item.description}`.toLowerCase().includes(filter.toLowerCase());
    const clearSearch = () => setFilter("");
    const selectedLabel = !isMulti && items.find(item => item.id === selected)?.name;
    const renderOption = item => <SelectOption key={item.id} value={item.id} description={item.description} isSelected={isMulti ? selected.includes(item.id) : selected === item.id}>{item.name}</SelectOption>;
    const toggle = toggleRef => <div className="content-select-toggle">
        <SearchIcon aria-hidden="true" />
        <TextInput
            ref={toggleRef}
            aria-label={ariaLabel}
            value={filter}
            placeholder={selectedLabel || placeholder}
            onFocus={() => setIsOpen(true)}
            onClick={() => setIsOpen(true)}
            onChange={(_, value) => { setFilter(value); setIsOpen(true); }}
        />
        {filter && <Button variant="plain" aria-label="Clear search" onClick={clearSearch}><TimesIcon /></Button>}
    </div>;
    return <Select
        className="content-select"
        variant="typeahead"
        isOpen={isOpen}
        selected={selected}
        onOpenChange={setIsOpen}
        onSelect={(_, value) => {
            onSelect(value);
            setFilter("");
            if (!isMulti) setIsOpen(false);
        }}
        toggle={toggle}
        shouldFocusToggleOnSelect={false}
        maxMenuHeight="280px"
        isScrollable
    >
        {groups ? groups.map(group => {
            const matches = group.items.filter(matchesFilter);
            return matches.length ? <SelectGroup key={group.label} label={group.label}>{matches.map(renderOption)}</SelectGroup> : null;
        }) : items.filter(matchesFilter).map(renderOption)}
    </Select>;
};

const EnvironmentSelect = ({ selected, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedName = environments.find(item => item.id === selected)?.name;
    return <Select
        className="environment-select"
        isOpen={isOpen}
        selected={selected}
        onOpenChange={setIsOpen}
        onSelect={(_, value) => { onSelect(value); setIsOpen(false); }}
        toggle={toggleRef => <button ref={toggleRef} type="button" className="environment-select-toggle" aria-label="Select environment" aria-expanded={isOpen} onClick={() => setIsOpen(current => !current)}>
            <span>{selectedName || "Select environment"}</span><AngleDownIcon aria-hidden="true" />
        </button>}
        isScrollable
        maxMenuHeight="320px"
    >
        {environments.map(item => <SelectOption key={item.id} value={item.id} description={item.description} isSelected={selected === item.id}>{item.name}</SelectOption>)}
    </Select>;
};

const SoftwareHeader = ({ concept }) => <>
    <Title headingLevel="h1" size="2xl" id="software-content-title">Software selection</Title>
    <p className="software-description">{concept}</p>
</>;

const BaseEnvironmentSection = ({ environment, onEnvironmentChange, children }) => <section className="software-section" aria-labelledby="base-environment-title">
    <Title headingLevel="h2" size="xl" id="base-environment-title">Base environment</Title>
    <p>{environment && environment !== "none" ? "Change the environment to explore the add-ons available for it." : "Select an environment to see its available add-ons."}</p>
    <FormGroup label="Select environment" fieldId="base-environment-select">
        <EnvironmentSelect selected={environment} onSelect={onEnvironmentChange} />
    </FormGroup>
    {children}
</section>;

const SoftwareContent = ({ environment, selectedAddOns, onEnvironmentChange, onToggleAddOn, onAddRecommended }) => {
    const [expandedGroups, setExpandedGroups] = useState({ specific: true, general: true });
    const specificAddOns = getEnvironmentAddOns(environment);
    const addOns = [...specificAddOns, ...generalAddOns];
    const environmentName = getEnvironmentName(environment);
    const recommendations = specificAddOns.map(item => item.id);
    const allRecommendedSelected = recommendations.every(id => selectedAddOns.includes(id));
    const toggleAddOn = onToggleAddOn;
    const addRecommended = () => onAddRecommended(recommendations);
    const selectedSpecific = specificAddOns.filter(item => selectedAddOns.includes(item.id));
    const selectedGeneral = generalAddOns.filter(item => selectedAddOns.includes(item.id));
    const renderTreeGroup = (key, label, items, position) => {
        if (!items.length) return null;
        const parentProps = { "aria-level": 1, "aria-posinset": position, "aria-setsize": items.length, isExpanded: expandedGroups[key], toggleAriaLabel: `${expandedGroups[key] ? "Collapse" : "Expand"} ${label}` };
        return <React.Fragment key={key}>
            <TreeRowWrapper row={{ props: parentProps }} className="software-tree-parent">
                <Td treeRow={{ rowIndex: position, props: parentProps, onCollapse: () => setExpandedGroups(current => ({ ...current, [key]: !current[key] })) }}>
                    <strong>{label}</strong><span className="software-tree-count">{items.length} selected</span>
                </Td>
                <Td />
            </TreeRowWrapper>
            {items.map((item, index) => {
                const childProps = { "aria-level": 2, "aria-posinset": index + 1, "aria-setsize": 0, isHidden: !expandedGroups[key] };
                return <TreeRowWrapper key={item.id} row={{ props: childProps }}>
                    <Td treeRow={{ rowIndex: index + 1, props: childProps, onCollapse: () => {} }} dataLabel="Name"><strong>{item.name}</strong><p>{item.description}</p></Td>
                    <Td isActionCell><Button variant="plain" icon={<MinusCircleIcon />} aria-label={`Remove ${item.name}`} onClick={() => toggleAddOn(item.id)} /></Td>
                </TreeRowWrapper>;
            })}
        </React.Fragment>;
    };
    return <section className="software-content" aria-labelledby="software-content-title">
        <SoftwareHeader concept="Concept 1 · Grouped menu and tree table. Choose a base environment, then add software." />
        <BaseEnvironmentSection environment={environment} onEnvironmentChange={onEnvironmentChange} />
        <section className="software-section additional-software" aria-labelledby="additional-software-title">
            <Title headingLevel="h2" size="xl" id="additional-software-title">Additional software</Title>
            <p>{environmentName ? `Choose add-ons for ${environmentName}. Recommended options appear first.` : "Choose optional add-ons available for any environment."}</p>
            {environmentName && <Alert variant="custom" customIcon={<RhUiCubesIcon />} isInline isExpandable component="h3" className="software-recommendations" title={`Recommended add-ons for ${environmentName}`} toggleAriaLabel={`Recommended add-ons for ${environmentName} details`}>
                <p>Choose the add-ons that fit this environment.</p>
                <div className="software-recommendation-list">
                    {specificAddOns.map(item => <div className="software-recommendation-item" key={item.id}>
                        <div><strong>{item.name}</strong><p>{item.description}</p></div>
                        <Button variant="link" icon={<PlusCircleIcon />} isDisabled={selectedAddOns.includes(item.id)} onClick={() => toggleAddOn(item.id)}>{selectedAddOns.includes(item.id) ? "Added" : "Add"}</Button>
                    </div>)}
                </div>
                <Button variant="link" isDisabled={allRecommendedSelected} onClick={addRecommended}>{allRecommendedSelected ? "All recommended add-ons added" : "Add all recommended"}</Button>
            </Alert>}
            <FormGroup label="Add-ons" fieldId="software-addon-select">
                <SearchSelect ariaLabel="Search and add software" placeholder="Search and add software" items={addOns} groups={environmentName ? [{ label: `For ${environmentName}`, items: specificAddOns }, { label: "Other add-ons", items: generalAddOns }] : [{ label: "Available add-ons", items: generalAddOns }]} selected={selectedAddOns} onSelect={toggleAddOn} isMulti />
            </FormGroup>
            <Table aria-label="Selected software add-ons" variant="compact" isTreeTable className="selected-software-table">
                <Thead><Tr><Th>Name</Th><Th screenReaderText="Actions" /></Tr></Thead>
                <Tbody>
                    {renderTreeGroup("specific", environmentName ? `For ${environmentName}` : "Environment add-ons", selectedSpecific, 1)}
                    {renderTreeGroup("general", "Other add-ons", selectedGeneral, 2)}
                    {!selectedSpecific.length && !selectedGeneral.length && <Tr><Td colSpan={2} className="empty-software-state">No additional software selected.</Td></Tr>}
                </Tbody>
            </Table>
        </section>
    </section>;
};

const AddOnChecklist = ({ items, selectedAddOns, onToggleAddOn, filter = "", idPrefix }) => {
    const visibleItems = items.filter(item => `${item.name} ${item.description}`.toLowerCase().includes(filter.toLowerCase()));
    return <div className="software-checklist">
        {visibleItems.map(item => <Checkbox
            key={item.id}
            id={`${idPrefix}-${item.id}`}
            label={item.name}
            description={item.description}
            isChecked={selectedAddOns.includes(item.id)}
            onChange={() => onToggleAddOn(item.id)}
        />)}
        {!visibleItems.length && <p className="software-no-results">No matching add-ons.</p>}
    </div>;
};

const SelectedAddOnsSummary = ({ environment, selectedAddOns, onToggleAddOn, showCategory = false, showSelectedIcon = false }) => {
    const currentEnvironmentAddOns = getEnvironmentAddOns(environment);
    const items = [...currentEnvironmentAddOns, ...generalAddOns].filter(item => selectedAddOns.includes(item.id));
    const specificIds = new Set(currentEnvironmentAddOns.map(item => item.id));
    return <section className="software-selection-summary" aria-labelledby="selected-addons-title">
        <Title headingLevel={showCategory ? "h2" : "h3"} size={showCategory ? "xl" : "lg"} id="selected-addons-title">{showSelectedIcon && <RhUiCheckClipboardIcon className="software-heading-icon" aria-hidden="true" />}<span>Selected software ({items.length})</span></Title>
        <Table aria-label="Selected software add-ons" variant="compact" className="selected-software-table">
            <Thead><Tr><Th>Name</Th>{showCategory && <Th>Category</Th>}<Th screenReaderText="Actions" /></Tr></Thead>
            <Tbody>
                {items.map(item => <Tr key={item.id}>
                    <Td dataLabel="Name"><strong>{item.name}</strong><p>{item.description}</p></Td>
                    {showCategory && <Td dataLabel="Category">{specificIds.has(item.id) ? "Base environment" : "Additional software"}</Td>}
                    <Td isActionCell><Button variant="plain" icon={<MinusCircleIcon />} aria-label={`Remove ${item.name}`} onClick={() => onToggleAddOn(item.id)} /></Td>
                </Tr>)}
                {!items.length && <Tr><Td colSpan={showCategory ? 3 : 2} className="empty-software-state">No additional software selected.</Td></Tr>}
            </Tbody>
        </Table>
    </section>;
};

const EnvironmentAddOnsTable = ({ environmentName, items, selectedAddOns, onToggleAddOn, idPrefix }) => <div className="environment-table-scroll">
    <Table aria-label={`Add-ons for ${environmentName}`} variant="compact" className="environment-software-table">
        <Thead><Tr><Th>Add-on</Th><Th>Description</Th></Tr></Thead>
        <Tbody>
            {items.map(item => <Tr key={item.id}>
                <Td dataLabel="Add-on">
                    <Checkbox
                        id={`${idPrefix}-${item.id}`}
                        label={item.name}
                        isChecked={selectedAddOns.includes(item.id)}
                        onChange={() => onToggleAddOn(item.id)}
                    />
                </Td>
                <Td dataLabel="Description">{item.description}</Td>
            </Tr>)}
        </Tbody>
    </Table>
</div>;

const SoftwareCatalogColumns = ({ environment, selectedAddOns, onEnvironmentChange, onToggleAddOn }) => {
    const environmentName = getEnvironmentName(environment);
    const specificAddOns = getEnvironmentAddOns(environment);
    return <section className="software-content" aria-labelledby="software-content-title">
        <SoftwareHeader concept="Concept 2 · Preview software as you explore base environments, then choose any additional software." />
        <BaseEnvironmentSection environment={environment} onEnvironmentChange={onEnvironmentChange}>
            {environmentName && <Alert
                variant="custom"
                customIcon={<RhUiCubesIcon />}
                isInline
                isExpandable
                component="h3"
                className="environment-software-alert"
                title={`Add-ons for ${environmentName}`}
                toggleAriaLabel={`Add-ons for ${environmentName}`}
            >
                <p>Each row is one selectable add-on for this environment.</p>
                <EnvironmentAddOnsTable environmentName={environmentName} items={specificAddOns} selectedAddOns={selectedAddOns} onToggleAddOn={onToggleAddOn} idPrefix="preview-specific" />
            </Alert>}
        </BaseEnvironmentSection>
        <section className="software-section additional-software" aria-labelledby="additional-software-title">
            <Title headingLevel="h2" size="xl" id="additional-software-title">Additional software</Title>
            <p>Search and add software by environment or from the full add-on catalog.</p>
            <FormGroup label="Add-ons" fieldId="preview-addon-select">
                <SearchSelect
                    ariaLabel="Search and add software"
                    placeholder="Search and add software"
                    items={[...specificAddOns, ...generalAddOns]}
                    groups={environmentName ? [{ label: `For ${environmentName}`, items: specificAddOns }, { label: "Other add-ons", items: generalAddOns }] : [{ label: "Available add-ons", items: generalAddOns }]}
                    selected={selectedAddOns}
                    onSelect={onToggleAddOn}
                    isMulti
                />
            </FormGroup>
        </section>
        <SelectedAddOnsSummary environment={environment} selectedAddOns={selectedAddOns} onToggleAddOn={onToggleAddOn} showCategory />
    </section>;
};

const SoftwareCatalogTable = ({ environment, selectedAddOns, onEnvironmentChange, onToggleAddOn }) => {
    const environmentName = getEnvironmentName(environment);
    const specificAddOns = getEnvironmentAddOns(environment);
    return <section className="software-content software-table-concept" aria-labelledby="software-content-title">
        <SoftwareHeader concept="Concept 4 · Compare environment-specific add-ons in a table before choosing." />
        <BaseEnvironmentSection environment={environment} onEnvironmentChange={onEnvironmentChange}>
            {environmentName && <div className="environment-table-section" aria-live="polite">
                <Title headingLevel="h3" size="lg" className="environment-table-title"><RhUiCubesIcon aria-hidden="true" /><span>Add-ons for {environmentName}</span></Title>
                <p>Each row is one selectable add-on for this environment.</p>
                <EnvironmentAddOnsTable environmentName={environmentName} items={specificAddOns} selectedAddOns={selectedAddOns} onToggleAddOn={onToggleAddOn} idPrefix="table-specific" />
            </div>}
        </BaseEnvironmentSection>
        <section className="software-section additional-software" aria-labelledby="additional-software-title">
            <Title headingLevel="h2" size="xl" id="additional-software-title">Additional software</Title>
            <p>Optional add-ons available with any base environment.</p>
            <FormGroup label="Add-ons" fieldId="table-addon-select">
                <SearchSelect ariaLabel="Search and add software" placeholder="Search and add software" items={generalAddOns} selected={selectedAddOns} onSelect={onToggleAddOn} isMulti />
            </FormGroup>
        </section>
        <SelectedAddOnsSummary environment={environment} selectedAddOns={selectedAddOns} onToggleAddOn={onToggleAddOn} showCategory showSelectedIcon />
    </section>;
};

const SoftwareCatalogTabs = ({ environment, selectedAddOns, onEnvironmentChange, onToggleAddOn, onAddRecommended }) => {
    const [activeCategory, setActiveCategory] = useState("environment");
    const [filter, setFilter] = useState("");
    const environmentName = getEnvironmentName(environment);
    const specificAddOns = getEnvironmentAddOns(environment);
    const allRecommendedSelected = specificAddOns.every(item => selectedAddOns.includes(item.id));
    const showCategory = (key, items, idPrefix) => <div className="software-tab-content">
        <SearchInput aria-label={`Search ${key === "environment" ? environmentName : "other"} add-ons`} placeholder="Search add-ons" value={filter} onChange={(_, value) => setFilter(value)} onClear={() => setFilter("")} />
        {key === "environment" && !environmentName ? <p>Select a base environment to see its add-ons.</p> : <AddOnChecklist items={items} selectedAddOns={selectedAddOns} onToggleAddOn={onToggleAddOn} filter={filter} idPrefix={idPrefix} />}
        {key === "environment" && <Button variant="link" isDisabled={allRecommendedSelected} onClick={() => onAddRecommended(specificAddOns.map(item => item.id))}>{allRecommendedSelected ? "All selected" : "Select all for this environment"}</Button>}
    </div>;
    return <section className="software-content" aria-labelledby="software-content-title">
        <SoftwareHeader concept="Concept 3 · Focus on one add-on category at a time with tabs." />
        <BaseEnvironmentSection environment={environment} onEnvironmentChange={onEnvironmentChange} />
        <section className="software-section additional-software" aria-labelledby="additional-software-title">
            <Title headingLevel="h2" size="xl" id="additional-software-title">Additional software</Title>
            <p>Switch categories to browse and select add-ons. Selections stay marked in each list.</p>
            <Tabs activeKey={activeCategory} onSelect={(_, key) => { setActiveCategory(key); setFilter(""); }} tabListAriaLabel="Add-on categories" className="software-category-tabs">
        <Tab eventKey="environment" title={<TabTitleText>{environmentName ? `For ${environmentName}` : "Choose an environment"}</TabTitleText>}>{environmentName ? showCategory("environment", specificAddOns, "tab-specific") : <p>Select a base environment to see its add-ons.</p>}</Tab>
                <Tab eventKey="other" title={<TabTitleText>Other add-ons</TabTitleText>}>{showCategory("other", generalAddOns, "tab-general")}</Tab>
            </Tabs>
        </section>
    </section>;
};

const PinAccessScreen = ({ onUnlock }) => {
    const [pin, setPin] = useState("");
    const [isVisible, setIsVisible] = useState(false);
    const [error, setError] = useState("");
    const submit = event => {
        event.preventDefault();
        if (!/^[0-9]+$/.test(pin)) {
            setError(pin ? "Enter a PIN using numbers only." : "Please enter a PIN.");
            document.getElementById("access-pin").focus();
            return;
        }
        setPin("");
        onUnlock();
    };
    return <main className="setup-backdrop theme-light">
        <section className="welcome-card pin-access" aria-labelledby="pin-access-title">
            <div className="pin-access-brand" aria-hidden="true"><RedhatIcon /></div>
            <p className="pin-access-eyebrow">Red Hat Enterprise Linux</p>
            <h1 id="pin-access-title">Access the remote installer</h1>
            <p className="welcome-copy">Install RHEL on another machine using this browser.</p>
            <form onSubmit={submit} noValidate>
                <label className="pin-access-label" htmlFor="access-pin">PIN <span aria-hidden="true">*</span></label>
                <div className={`pin-access-input${error ? " has-error" : ""}`}>
                    <input id="access-pin" name="pin" type={isVisible ? "text" : "password"} inputMode="numeric" autoComplete="off" required placeholder="Enter PIN" value={pin} aria-invalid={Boolean(error)} aria-describedby={`pin-access-help${error ? " pin-access-error" : ""}`} onChange={event => { setPin(event.target.value); setError(""); }} />
                    <button type="button" className="pin-access-visibility" aria-label={isVisible ? "Hide PIN" : "Show PIN"} aria-pressed={isVisible} onClick={() => setIsVisible(current => !current)}>{isVisible ? <EyeSlashIcon /> : <EyeIcon />}</button>
                </div>
                <FormHelperText className="pin-access-helper">
                    <HelperText id="pin-access-help">
                        <HelperTextItem>Enter the PIN for the machine you are installing.</HelperTextItem>
                    </HelperText>
                    <HelperText isLiveRegion>
                        {error && <HelperTextItem id="pin-access-error" variant="error">{error}</HelperTextItem>}
                    </HelperText>
                </FormHelperText>
                <div className="pin-access-actions">
                    <button type="submit" className="pin-access-submit">Connect to installer <ArrowRightIcon aria-hidden="true" /></button>
                </div>
            </form>
        </section>
    </main>;
};

function App() {
    const [hasAccess, setHasAccess] = useState(false);
    const [theme, setTheme] = useState("light");
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [completedSteps, setCompletedSteps] = useState([]);
    const [installationMode, setInstallationMode] = useState("package");
    const [language, setLanguage] = useState("");
    const [keyboard, setKeyboard] = useState("");
    const [softwareEnvironment, setSoftwareEnvironment] = useState("");
    const [selectedSoftwareAddOns, setSelectedSoftwareAddOns] = useState([]);
    const [showSavedIterations, setShowSavedIterations] = useState(false);
    const [activeStepId, setActiveStepId] = useState("setup-step-1");
    const [wizardKey, setWizardKey] = useState(0);
    const [wizardStartIndex, setWizardStartIndex] = useState(1);
    const changeSoftwareEnvironment = id => setSoftwareEnvironment(id);
    const toggleSoftwareAddOn = id => setSelectedSoftwareAddOns(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
    const addRecommendedSoftware = ids => setSelectedSoftwareAddOns(current => [...new Set([...current, ...ids])]);
    const softwareProps = {
        environment: softwareEnvironment,
        selectedAddOns: selectedSoftwareAddOns.filter(id => generalAddOns.some(item => item.id === id) || getEnvironmentAddOns(softwareEnvironment).some(item => item.id === id)),
        onEnvironmentChange: changeSoftwareEnvironment,
        onToggleAddOn: toggleSoftwareAddOn,
        onAddRecommended: addRecommendedSoftware,
    };
    useEffect(() => {
        document.documentElement.classList.toggle("pf-v6-theme-dark", theme === "dark");
        return () => document.documentElement.classList.remove("pf-v6-theme-dark");
    }, [theme]);
    const showOpeningPage = () => {
        setHasAccess(false);
        setTheme("light");
        setStarted(false);
        setFinished(false);
        setCompletedSteps([]);
    };
    const toggleSavedIterations = () => {
        const nextShowSavedIterations = !showSavedIterations;
        let nextStepId = activeStepId;
        if (nextShowSavedIterations && activeStepId === "setup-step-6") nextStepId = "setup-step-6-grouped";
        if (!nextShowSavedIterations && archivedIterationIds.includes(activeStepId)) nextStepId = "setup-step-6";
        setShowSavedIterations(nextShowSavedIterations);
        setActiveStepId(nextStepId);
        setWizardStartIndex(getWizardStartIndex(nextStepId, nextShowSavedIterations));
        setWizardKey(current => current + 1);
    };
    const steps = stepContent.map(({ name, description }, index) => index === 5 ? <WizardStep
        key={name}
        id="setup-step-6"
        name={name}
        status={completedSteps.includes("setup-step-6") ? "success" : "default"}
        {...(showSavedIterations ? { steps: [
            <WizardStep key="grouped" id="setup-step-6-grouped" name="A. Grouped menu"><SoftwareContent {...softwareProps} /></WizardStep>,
            <WizardStep key="columns" id="setup-step-6-columns" name="B. Environment preview"><SoftwareCatalogColumns {...softwareProps} /></WizardStep>,
            <WizardStep key="table" id="setup-step-6-table" name="D. Software table"><SoftwareCatalogTable {...softwareProps} /></WizardStep>,
        ] } : {})}
    >{!showSavedIterations && <SoftwareCatalogTabs {...softwareProps} />}</WizardStep> : <WizardStep
        key={name}
        id={`setup-step-${index + 1}`}
        name={name}
        status={completedSteps.includes(`setup-step-${index + 1}`) ? "success" : "default"}
        footer={{ nextButtonText: index === stepContent.length - 1 ? "Finish" : "Next" }}
    >
        {index === 0 ? <LanguageAndKeyboardContent language={language} keyboard={keyboard} setLanguage={setLanguage} setKeyboard={setKeyboard} /> : index === 2 ? <DateAndTimeContent /> : index === 4 ? <InstallationContent mode={installationMode} setMode={setInstallationMode} /> : <section className="step-content" aria-labelledby={`setup-step-${index + 1}-title`}>
            <Title headingLevel="h1" size="2xl" id={`setup-step-${index + 1}-title`}>{name}</Title>
            <p>{description}</p>
        </section>}
    </WizardStep>);

    if (!hasAccess) return <PinAccessScreen onUnlock={() => setHasAccess(true)} />;

    return <main className={`setup-backdrop theme-${theme}`}>
        {!started ? <section className="welcome-card" aria-labelledby="welcome-title">
            <div className="brand-mark" aria-hidden="true"><RedhatIcon /></div>
            <p className="eyebrow">Red Hat Enterprise Linux</p>
            <h1 id="welcome-title">Welcome</h1>
            <p className="welcome-copy">Let’s get your system ready. This guided setup will help you configure the essentials before installation.</p>
            <div className="appearance-selector">
                <span>Appearance</span>
                <AppearanceSwitch theme={theme} setTheme={setTheme} />
            </div>
            <div className="welcome-actions">
                <Button variant="primary" icon={<ArrowRightIcon />} iconPosition="end" onClick={() => setStarted(true)}>Install RHEL</Button>
                <Button variant="secondary" onClick={() => setStarted(false)}>Cancel</Button>
            </div>
        </section> : finished ? <section className="welcome-card completion-card">
            <div className="brand-mark completion-mark" aria-hidden="true">✓</div>
            <h1>Setup complete</h1>
            <p className="welcome-copy">You’ve reached the end of the setup wizard.</p>
            <Button variant="primary" onClick={showOpeningPage}>Return to opening page</Button>
        </section> : <div className="wizard-frame">
            <header className="wizard-brand">
                <span className="mini-mark" aria-hidden="true"><RedhatIcon /></span>
                <span>Red Hat Enterprise Linux setup</span>
                <div className="wizard-tools">
                    <ThemeToggle theme={theme} setTheme={setTheme} isCompact />
                    <Tooltip content={showSavedIterations ? "Hide saved iterations" : "Show saved iterations"}>
                        <Button
                            variant="plain"
                            className="saved-iterations-toggle"
                            icon={<RhUiTrashIcon />}
                            aria-label={showSavedIterations ? "Hide saved iterations" : "Show saved iterations"}
                            aria-pressed={showSavedIterations}
                            onClick={toggleSavedIterations}
                        />
                    </Tooltip>
                    <Button variant="link" onClick={showOpeningPage}>Opening page</Button>
                </div>
            </header>
            <Wizard
                key={wizardKey}
                className="setup-wizard"
                navAriaLabel="Setup steps"
                startIndex={wizardStartIndex}
                onSave={() => {
                    setCompletedSteps(stepContent.map((_, index) => `setup-step-${index + 1}`));
                    setFinished(true);
                }}
                onClose={showOpeningPage}
                onStepChange={(event, currentStep, previousStep) => {
                    setActiveStepId(currentStep.id);
                    if (currentStep.index > previousStep.index) {
                        setCompletedSteps(previous => {
                            const completedIds = previousStep.parentId ? [] : [previousStep.id];
                            if (previousStep.parentId === "setup-step-6" && currentStep.id === "setup-step-7") completedIds.push("setup-step-6");
                            return [...new Set([...previous, ...completedIds])];
                        });
                    }
                }}
            >{steps}</Wizard>
        </div>}
    </main>;
}

createRoot(document.getElementById("app")).render(<App />);
