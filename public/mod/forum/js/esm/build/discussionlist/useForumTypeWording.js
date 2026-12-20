import{useEffect as o,useState as i}from"react";import{getString as g}from"@moodle/lms/core/stringUtils";/**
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
 */const m={qanda:"noquestions",news:"nonews"},p=e=>m[e]??"nodiscussions",a=e=>{const[s,r]=i("");return o(()=>{let t=!1;return g(p(e),"mod_forum").then(n=>{t||r(n)}),()=>{t=!0}},[e]),{emptyMessage:s}};export{p as getEmptyMessageIdentifier,a as useForumTypeWording};
