## Overview

This document lists a selection of bugs that were identified and corrected in the  
Lead Management & Scheduling App.

---

### 1. Leads Not Saving to Database

**File**: `src/services/databaseService.ts`  
**Priority**: Major  
**Status**: Fixed

#### What Happened

Newly submitted leads disappeared after a browser refresh.

#### Why It Happened

The system saved leads locally but skipped inserting them into the Supabase database.

#### How We Fixed It

Inserted a backend save step directly after successful form submissions.

#### End Result

- ✅ Leads persist across sessions
- ✅ No accidental data loss
- ✅ Backend data integrity restored

---

### 2. Wrong Index Used in AI Output

**File**: `src/services/aiHandler.ts`  
**Priority**: Critical  
**Status**: Fixed

#### What Happened

AI responses often showed generic fallback text rather than the intended output.

#### Why It Happened

The function pulled `choices[1]` from the API response instead of `choices[0]`.

#### How We Fixed It

Adjusted the array index to `[0]` to retrieve the correct AI-generated result.

#### End Result

- ✅ Accurate and relevant AI responses
- ✅ Reduced fallback messages
- ✅ Better overall user experience

---

### 3. Extra Confirmation Emails Sent

**File**: `src/services/emailService.ts`  
**Priority**: Critical  
**Status**: Fixed

#### What Happened

Users received two identical confirmation emails for the same submission.

#### Why It Happened

The send function was invoked in two different code locations without coordination.

#### How We Fixed It

Removed the duplicate trigger, ensuring only one send event occurs.

#### End Result

- ✅ Only one email per lead submission
- ✅ Reduced sending costs
- ✅ Lower risk of spam filtering

---

### 4. Missing “Industry” Data in Leads

**File**: `src/types/Lead.ts`  
**Priority**: Critical  
**Status**: Fixed

#### What Happened

The `industry` value from the form was absent in the stored lead data.

#### Why It Happened

The `Lead` interface was not updated after new fields were added to the form.

#### How We Fixed It

Added the missing property to the interface and verified type alignment.

#### End Result

- ✅ All form data captured correctly
- ✅ Reliable analytics and reports
- ✅ Data model matches frontend

---

### 5. Deprecation Warnings from React Router

**File**: `src/routes/routerConfig.ts`  
**Priority**: Minor  
**Status**: Fixed

#### What Happened

Console showed React Router v7 warning messages on page loads.

#### Why It Happened

Two required “future flags” were missing from the router configuration.

#### How We Fixed It

Added `startTransition` and `relativeSplatPath` to the router setup.

#### End Result

- ✅ Clean console output
- ✅ Future-proof routing setup
