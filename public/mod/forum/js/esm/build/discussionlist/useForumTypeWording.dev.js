var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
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
import { useEffect, useState } from "react";
import { getString } from "@moodle/lms/core/stringUtils";
const EMPTY_MESSAGE_STRINGS = {
  qanda: "noquestions",
  news: "nonews"
};
const getEmptyMessageIdentifier = /* @__PURE__ */ __name((type) => EMPTY_MESSAGE_STRINGS[type] ?? "nodiscussions", "getEmptyMessageIdentifier");
const useForumTypeWording = /* @__PURE__ */ __name((type) => {
  const [emptyMessage, setEmptyMessage] = useState("");
  useEffect(() => {
    let cancelled = false;
    void getString(getEmptyMessageIdentifier(type), "mod_forum").then((text) => {
      if (!cancelled) {
        setEmptyMessage(text);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [type]);
  return { emptyMessage };
}, "useForumTypeWording");
export {
  getEmptyMessageIdentifier,
  useForumTypeWording
};
//# sourceMappingURL=useForumTypeWording.dev.js.map
