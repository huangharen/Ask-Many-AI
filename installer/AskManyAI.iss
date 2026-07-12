#ifndef MyAppVersion
  #define MyAppVersion "0.1.0"
#endif

#define MyAppName "Ask Many AI"
#define MyAppPublisher "Ask Many AI"
#define MyAppExeName "Ask Many AI.exe"

[Setup]
AppId={{77317B7B-205A-46DC-9744-EC0F90FC9047}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} {#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppCopyright=Copyright (C) 2026 Ask Many AI contributors
VersionInfoCompany={#MyAppPublisher}
VersionInfoDescription={#MyAppName} Installer
VersionInfoOriginalFileName=Ask-Many-AI-Setup-{#MyAppVersion}-x64.exe
VersionInfoProductName={#MyAppName}
VersionInfoProductVersion={#MyAppVersion}
VersionInfoVersion={#MyAppVersion}

DefaultDirName={code:GetDefaultInstallDir}
DefaultGroupName={#MyAppName}
DisableDirPage=no
DisableProgramGroupPage=yes
DisableWelcomePage=no
DisableReadyPage=no
AlwaysShowDirOnReadyPage=yes
AppendDefaultDirName=yes
UsePreviousAppDir=yes
UsePreviousLanguage=yes
AllowNoIcons=yes
DirExistsWarning=auto

ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0
PrivilegesRequired=admin
PrivilegesRequiredOverridesAllowed=commandline
CloseApplications=yes
CloseApplicationsFilter={#MyAppExeName}
RestartApplications=no
RestartIfNeededByRun=no

OutputDir=..\release\installer
OutputBaseFilename=Ask-Many-AI-Setup-{#MyAppVersion}-x64
SetupIconFile=..\app\assets\branding\app-icon.ico
UninstallDisplayIcon={app}\{#MyAppExeName}
Compression=lzma2/ultra64
LZMAUseSeparateProcess=yes
SolidCompression=yes
MergeDuplicateFiles=yes

WizardStyle=modern dynamic windows11 includetitlebar hidebevels
WizardSizePercent=125,120
WizardKeepAspectRatio=yes
WizardImageFile=assets\wizard-side.png
WizardImageFileDynamicDark=assets\wizard-side.png
WizardImageBackColor=#0B1020
WizardImageBackColorDynamicDark=#0B1020
WizardSmallImageFile=..\app\assets\branding\app-icon.png
WizardSmallImageFileDynamicDark=..\app\assets\branding\app-icon.png
WizardSmallImageBackColor=#F6F5FF
WizardSmallImageBackColorDynamicDark=#111422

[Languages]
Name: "chinesesimplified"; MessagesFile: "languages\ChineseSimplified.isl"; LicenseFile: "EULA.zh-CN.txt"
Name: "english"; MessagesFile: "compiler:Default.isl"; LicenseFile: "EULA.en-US.txt"

[CustomMessages]
chinesesimplified.WelcomeTitle=欢迎安装 Ask Many AI
chinesesimplified.WelcomeBody=一个问题，同时获得多个 AI 的回答。%n%n安装向导将引导你完成安装，并允许你选择安装位置。
chinesesimplified.InstallPathDescription=选择 Ask Many AI 的安装位置，然后点击“下一步”。
chinesesimplified.DataLocationNotice=个人设置、历史对话与 API 配置仍保存在 C 盘的 AppData 中，不随安装目录迁移。
chinesesimplified.FinishedBody=Ask Many AI 已安装完成。你可以立即启动应用，也可以稍后从开始菜单或桌面快捷方式打开。

english.WelcomeTitle=Welcome to Ask Many AI
english.WelcomeBody=Ask one question and compare answers from multiple AI models.%n%nThis wizard will guide you through installation and let you choose where the app is installed.
english.InstallPathDescription=Choose where Ask Many AI should be installed, then select Next.
english.DataLocationNotice=Personal settings, conversation history, and API configuration remain in AppData on drive C: and do not move with the installation folder.
english.FinishedBody=Ask Many AI has been installed. You can launch it now or open it later from the Start menu or desktop shortcut.

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: checkedonce

[Files]
Source: "..\release\Ask Many AI\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; IconFilename: "{app}\Ask Many AI.ico"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; IconFilename: "{app}\Ask Many AI.ico"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "{cm:LaunchProgram,{#MyAppName}}"; WorkingDir: "{app}"; Flags: nowait postinstall skipifsilent

[Code]
var
  DataLocationLabel: TNewStaticText;

function GetDefaultInstallDir(Param: String): String;
begin
  if DirExists('D:\') then
    Result := 'D:\Program Files\Ask Many AI'
  else
    Result := ExpandConstant('{autopf}\Ask Many AI');
end;

procedure InitializeWizard;
begin
  WizardForm.WelcomeLabel1.Caption := CustomMessage('WelcomeTitle');
  WizardForm.WelcomeLabel1.Font.Style := [fsBold];
  WizardForm.WelcomeLabel1.Font.Size := 18;
  WizardForm.WelcomeLabel2.Caption := CustomMessage('WelcomeBody');
  WizardForm.SelectDirLabel.Caption := CustomMessage('InstallPathDescription');
  WizardForm.FinishedLabel.Caption := CustomMessage('FinishedBody');

  DataLocationLabel := TNewStaticText.Create(WizardForm.SelectDirPage);
  DataLocationLabel.Parent := WizardForm.SelectDirPage;
  DataLocationLabel.Left := WizardForm.DirEdit.Left;
  DataLocationLabel.Top := WizardForm.DirEdit.Top + WizardForm.DirEdit.Height + ScaleY(14);
  DataLocationLabel.Width := WizardForm.DirEdit.Width;
  DataLocationLabel.Height := ScaleY(48);
  DataLocationLabel.AutoSize := False;
  DataLocationLabel.WordWrap := True;
  DataLocationLabel.Caption := CustomMessage('DataLocationNotice');
end;
