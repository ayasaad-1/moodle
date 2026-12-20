// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Hook that gives the discussion list the wording that depends on the forum type.
 *
 * The forum type only changes wording, never behaviour: what the user can do is decided on the server.
 * The notices already come from the server with their final text, so only the wording built here varies by type.
 * The strings are the ones the current list uses (templates/qanda_discussion_list.mustache and
 * templates/news_discussion_list.mustache), until the other forum types get their own designs.
 *
 * @module     mod_forum/discussionlist/useForumTypeWording
 * @copyright  2026 Aya Saad <aya.saad@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useState} from 'react';
import {getString} from '@moodle/lms/core/stringUtils';

/** The wording of the discussion list for one forum type. */
export type ForumTypeWording = {
    /** The message shown when the list has no discussions. Empty until the string has loaded. */
    emptyMessage: string;
};

/** The mod_forum string for an empty list, for the types that have their own. Other types use nodiscussions. */
const EMPTY_MESSAGE_STRINGS: Record<string, string> = {
    qanda: 'noquestions',
    news: 'nonews',
};

/**
 * Get the mod_forum string identifier for the empty list of a forum type.
 *
 * @param type The forum type, such as general, eachuser, qanda or news.
 * @returns The string identifier.
 */
export const getEmptyMessageIdentifier = (type: string): string => EMPTY_MESSAGE_STRINGS[type] ?? 'nodiscussions';

/**
 * Load the discussion list wording for a forum type.
 *
 * @param type The forum type, such as general, eachuser, qanda or news.
 * @returns The wording. Each value is empty until its string has loaded.
 */
export const useForumTypeWording = (type: string): ForumTypeWording => {
    const [emptyMessage, setEmptyMessage] = useState('');

    useEffect(() => {
        let cancelled = false;
        void getString(getEmptyMessageIdentifier(type), 'mod_forum').then(text => {
            if (!cancelled) {
                setEmptyMessage(text);
            }
        });

        return () => {
            cancelled = true;
        };
    }, [type]);

    return {emptyMessage};
};
