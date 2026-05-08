#!/bin/bash

# This script submits feedback to the Expo documentation API.
# Run this from a terminal with internet access.

echo "Submitting package.json feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/config/package-json/",
  "feedback": "🤖 Agent feedback: The autolinking section lacks a configuration example. Additionally, the text for install.exclude should clarify that the property resides under the \"expo\" key. Note: documentation refers to v54.0.0 but SDK 55 is now stable."
}'

echo -e "\n\nSubmitting SwiftUI feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/ui/swift-ui/",
  "feedback": "🤖 Agent feedback: The documentation is missing critical information on the Modifiers system and the RNHostView component. Additionally, many component sections (BottomSheet, List, etc.) are empty headers with no content. Grammar fix: in the Host description, change \"which underlying uses\" to \"which internally uses\"."
}'

echo -e "\n\nSubmitting Location feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/location/",
  "feedback": "🤖 Agent feedback: 1. Rendering error in Hooks section showing dangling </permissionresponse> tags. 2. Internal anchor links in the API section are likely broken due to casing/ID mismatches. 3. Return types in the Methods section use inconsistent lowercase (e.g., locationgeocodedlocation[]). 4. Suggest clarifying that isAndroidForegroundServiceEnabled also handles the Android 14+ FOREGROUND_SERVICE_LOCATION permission."
}'

echo -e "\n\nSubmitting TrackingTransparency feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/tracking-transparency/",
  "feedback": "🤖 Agent feedback: 1. Rendering bug in Hooks section (dangling </permissionresponse> tag). 2. getAdvertisingId references isLimitAdTrackingEnabled() which is not documented. 3. Examples are inconsistent between named imports and module-object calls. 4. Web platform is mentioned in text but missing from the header platform list."
}'

echo -e "\n\nSubmitting ScreenCapture feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/screen-capture/",
  "feedback": "🤖 Agent feedback: 1. Contradiction in permission requirements: intro says Android 13 or lower needs READ_MEDIA_IMAGES, but addScreenshotListener correctly notes pre-Android 13 needs READ_EXTERNAL_STORAGE. 2. Enums section uses full-width equals signs (＝) which causes syntax errors on copy-paste. 3. Examples should use the useScreenshotListener hook instead of manual useEffect listeners."
}'

echo -e "\n\nSubmitting Notifications feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/notifications/",
  "feedback": "🤖 Agent feedback: 1. API return types like devicepushtoken are incorrectly lowercased. 2. NotificationContent interface table erroneously lists data as undefined. 3. Deep linking example should demonstrate clearing the last notification response to avoid redundant redirects. 4. Platform support labels for AudioAttributes are inconsistent with the property naming."
}'

echo -e "\n\nSubmitting TaskManager feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/task-manager/",
  "feedback": "🤖 Agent feedback: 1. Rendering bug: The appState property in TaskManagerTaskBodyExecutionInfo has an empty \"Only for:\" platform label. 2. Missing guidance on where to place defineTask in an Expo Router project for global scope compliance. 3. The TaskManagerTask interface should list the standard taskType constants used by other Expo SDK libraries."
}'

echo -e "\n\nSubmitting SecureStore feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/secure-store/",
  "feedback": "🤖 Agent feedback: 1. API return types are inconsistently lowercased. 2. Documentation lacks explicit details on error handling when requireAuthentication is set and biometric auth is cancelled. 3. Should include a warning about Android Auto Backup and how to prevent sensitive data from leaking to the cloud. 4. Missing clear specs on maximum value length for each platform."
}'

echo -e "\n\nSubmitting Battery feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/battery/",
  "feedback": "🤖 Agent feedback: 1. API return types use inconsistent lowercase. 2. Documentation lacks a browser compatibility table for Web platform given the deprecation of Battery API in major browsers. 3. Should clarify if isLowPowerModeEnabledAsync has a corresponding event listener or if it requires manual polling."
}'

echo -e "\n\nSubmitting BackgroundTask feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/background-task/",
  "feedback": "🤖 Agent feedback: 1. Syntax Error: The defineTask example uses await inside a non-async arrow function. 2. Rendering bug: Enum sections use full-width equals signs (＝) which cause syntax errors on copy-paste. 3. Documentation should clarify that for Android debugging, <package-name> refers to the android.package value in app.json."
}'

echo -e "\n\nSubmitting AppleAuthentication feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/apple-authentication/",
  "feedback": "🤖 Agent feedback: 1. Rendering bug: Enum sections use full-width equals signs (＝) instead of standard ones, causing syntax errors on copy-paste. 2. The signOutAsync section should explicitly explain *why* it is counterintuitive (e.g., revoking session vs device logout). 3. Suggest adding a direct link to expo-secure-store in the persistence note, as it is the standard solution for the mentioned first-time-only data issue."
}'

echo -e "\n\nSubmitting Device feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/device/",
  "feedback": "🤖 Agent feedback: 1. API property tables lack \"Read-only\" markers for clarity. 2. Documentation should explicitly define the difference between modelName, designName, and productName for Android devices. 3. Should include a note on Web platform fallbacks for privacy-restricted properties like totalMemory."
}'

echo -e "\n\nSubmitting Router Link feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/router/reference/link/",
  "feedback": "🤖 Agent feedback: 1. Platform Support Gap: The \"download\" and \"rel\" properties lack platform badges indicating they are Web-only. 2. Ambiguity: Documentation should clarify how \"target=\"_blank\"\" behaves on native iOS/Android (e.g., interaction with WebBrowser). 3. Readability: The type definition for \"target\" includes TypeScript artifacts (\"& object\") that should be hidden from user-facing docs."
}'

echo -e "\n\nSubmitting DocumentPicker feedback..."
curl -X POST https://api.expo.dev/v2/feedback/docs-send \
-H 'Content-Type: application/json' \
-d '{
  "url": "/versions/v54.0.0/sdk/document-picker/",
  "feedback": "🤖 Agent feedback: 1. Critical Type Error: getDocumentAsync is incorrectly labeled as a React.Element; it should be a function returning a Promise. 2. Rendering bug: Multiple \"Only for:\" platform labels are empty in the property and type tables. 3. Suggest adding a note on the differences between Android MIME types and iOS UTIs to help with the \"type\" property configuration."
}'
