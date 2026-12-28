/*
 * TrueStatus, a Vencord plugin
 * Copyright (c) 2026 BebekXDW
 * SPDX-License-Identifier: LicenseRef-TrueStatus
 * See the LICENSE file for the full terms
 */

import definePlugin from "@utils/types";

export default definePlugin({
    name: "TrueStatus",
    description: "Keeps your status as whatever you set it to, instead of switching to idle when you're inactive, lock your screen or suspend",
    tags: ["Activity", "Customisation"],
    authors: [{ name: "BebekXDW", id: 0n }],

    patches: [
        {
            // Only the status shown to others is patched. Discord's internal idle/AFK state is left alone
            // so mobile push notifications and unread tracking keep working while you're away.
            find: '="SelfPresenceStore"',
            replacement: {
                match: /\i\.\i\.getIdleSince\(\)\?\?0/,
                replace: "0"
            }
        }
    ]
});
