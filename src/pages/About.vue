<template>
  <div>
    <h1 class="text-4xl">About</h1>
    <button @click="user.email.send()">Send email</button>
    <button @click="makeToast">Make Toast</button>
  </div>
</template>

<script setup>
import * as Sentry from "@sentry/vue";

const user = {};

const post = {
  id: 1,
  title: "Hello World",
  body: "Lorem ipsum. Blah, blah, blah...",
};

Sentry.setContext("post", {
  id: post.id,
  postTitle: post.title,
}); // Context must only be an object
Sentry.setTag("randomTag", "hello tag"); // For a primitive value

const makeToast = () => {
  sliceBread();
};
</script>
