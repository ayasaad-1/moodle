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
 * Jest tests for the useForumTypeWording hook.
 *
 * @module     mod_forum/tests/discussionlist/useForumTypeWording
 * @copyright  2026 Aya Saad <aya.saad@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {renderHook, waitFor} from '@testing-library/react';
import {getEmptyMessageIdentifier, useForumTypeWording} from '../../src/discussionlist/useForumTypeWording';

describe('mod_forum/discussionlist/useForumTypeWording', () => {
    beforeEach(() => {
        mockString('nodiscussions', 'mod_forum', 'There are no discussion topics yet in this forum.');
        mockString('noquestions', 'mod_forum', 'There are no questions yet in this forum.');
        mockString('nonews', 'mod_forum', 'No announcements have been posted yet.');
    });

    it.each([
        ['general', 'nodiscussions', 'There are no discussion topics yet in this forum.'],
        ['eachuser', 'nodiscussions', 'There are no discussion topics yet in this forum.'],
        ['qanda', 'noquestions', 'There are no questions yet in this forum.'],
        ['news', 'nonews', 'No announcements have been posted yet.'],
    ])('gives the %s forum its own empty message', async (type, identifier, message) => {
        expect(getEmptyMessageIdentifier(type)).toBe(identifier);

        const {result} = renderHook(() => useForumTypeWording(type));
        await waitFor(() => {
            expect(result.current.emptyMessage).toBe(message);
        });
    });

    it('starts with an empty message while the string loads', async () => {
        const {result} = renderHook(() => useForumTypeWording('qanda'));
        expect(result.current.emptyMessage).toBe('');

        await waitFor(() => {
            expect(result.current.emptyMessage).toBe('There are no questions yet in this forum.');
        });
    });

    it('uses the general wording for a type without its own', () => {
        expect(getEmptyMessageIdentifier('single')).toBe('nodiscussions');
    });

    it('loads the new wording when the type changes', async () => {
        const {result, rerender} = renderHook(({type}) => useForumTypeWording(type), {initialProps: {type: 'general'}});
        await waitFor(() => {
            expect(result.current.emptyMessage).toBe('There are no discussion topics yet in this forum.');
        });

        rerender({type: 'news'});
        await waitFor(() => {
            expect(result.current.emptyMessage).toBe('No announcements have been posted yet.');
        });
    });
});
