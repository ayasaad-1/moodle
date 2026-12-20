import{useDiscussionList as g}from"@moodle/lms/mod_forum/discussionlist/useDiscussionList";import{useForumTypeWording as y}from"@moodle/lms/mod_forum/discussionlist/useForumTypeWording";import L from"@moodle/lms/mod_forum/discussionlist/components/DiscussionCard";import v from"@moodle/lms/mod_forum/discussionlist/components/EmptyState";import D from"@moodle/lms/mod_forum/discussionlist/components/ErrorState";import b from"@moodle/lms/mod_forum/discussionlist/components/ListHeader";import N from"@moodle/lms/mod_forum/discussionlist/components/LoadingState";import _ from"@moodle/lms/mod_forum/discussionlist/components/Notices";import{jsx as s,jsxs as m}from"react/jsx-runtime";/**
 * Root React component for the forum discussion list.
 *
 * Mounted from mod/forum/view.php via
 * html_writer::react_component('@moodle/lms/mod_forum/discussionlist/DiscussionList', $props).
 *
 * @module     mod_forum/discussionlist/DiscussionList
 * @copyright  2026 Andi Permana <andi.permana@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function k({forumId:u,type:n,sortOrder:d,page:c,perPage:a,groupId:r}){const t={sortOrder:d,page:c,perPage:a};r>0&&(t.groupId=r);const{error:l,items:i,data:o}=g(u,t),{emptyMessage:f}=y(n);if(l)return s("div",{className:"mod_forum-discussionlist",children:s(D,{})});if(!o)return s("div",{className:"mod_forum-discussionlist",children:s(N,{})});const p=o.forum.userstate.tracked===1;return m("div",{className:"mod_forum-discussionlist",children:[s(_,{notices:o.notices}),i.length===0&&s(v,{message:f}),i.length>0&&m("div",{className:"mod_forum-discussionlist-container",children:[s(b,{}),s("ul",{className:"mod_forum-discussionlist-items",role:"list",children:i.map(e=>s("li",{className:"mod_forum-discussionlist-item",children:s(L,{summary:e,tracked:p})},e.id))})]})]})}export{k as default};
