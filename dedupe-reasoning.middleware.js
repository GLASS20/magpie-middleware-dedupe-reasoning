var REASONING_KEYS = ["reasoning_content", "reasoning", "reasoning_details"];

function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function pickReasoningText(msg) {
  for (var i = 0; i < REASONING_KEYS.length; i++) {
    var k = REASONING_KEYS[i];
    if (hasOwn(msg, k) && typeof msg[k] === "string" && msg[k].length > 0) {
      return msg[k];
    }
  }
  return "";
}

function dedupeAssistantMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.role !== "assistant") {
    return msg;
  }

  var hasContent = hasOwn(msg, "reasoning_content") && msg.reasoning_content != null;
  var text = hasContent ? msg.reasoning_content : pickReasoningText(msg);

  if (typeof text === "string" && text.length > 0) {
    msg.reasoning_content = text;
  }

  if (hasOwn(msg, "reasoning")) {
    delete msg.reasoning;
  }
  if (hasOwn(msg, "reasoning_details")) {
    delete msg.reasoning_details;
  }

  return msg;
}

export function onRequest(body, ctx) {
  if (!body || typeof body !== "object" || !Array.isArray(body.messages)) {
    return;
  }

  var changed = false;
  for (var i = 0; i < body.messages.length; i++) {
    var m = body.messages[i];
    if (m && m.role === "assistant") {
      if (hasOwn(m, "reasoning") || hasOwn(m, "reasoning_details")) {
        dedupeAssistantMessage(m);
        changed = true;
      }
    }
  }

  if (changed) {
    return body;
  }
}
