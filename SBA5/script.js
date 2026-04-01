const STORAGE_KEY = "blogPosts";

const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const errorMessage = document.getElementById("error-message");
const postsContainer = document.getElementById("postsContainer");
const formHeading = document.getElementById("formHeading");
const submitButton = document.getElementById("submitButton");

let posts = [];
let editingPostId = null;

function savePosts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function loadPosts() {
    const savedPosts = localStorage.getItem(STORAGE_KEY);

    if (!savedPosts) {
        posts = [];
        return;
    }

    try {
        const parsedPosts = JSON.parse(savedPosts);
        posts = Array.isArray(parsedPosts) ? parsedPosts : [];
    } catch (error) {
        posts = [];
    }
}

function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleString();
}

function renderPosts() {
    postsContainer.innerHTML = "";

    if (posts.length === 0) {
        const emptyState = document.createElement("p");
        emptyState.className = "empty-state";
        emptyState.textContent = "No posts yet. Add one above.";
        postsContainer.appendChild(emptyState);
        return;
    }

    posts.forEach((post) => {
        const postCard = document.createElement("article");
        postCard.className = "post-card";
        postCard.dataset.id = post.id;

        const postTitle = document.createElement("h3");
        postTitle.textContent = post.title;

        const postTimestamp = document.createElement("p");
        postTimestamp.className = "post-meta";
        postTimestamp.textContent = "Saved: " + formatTimestamp(post.timestamp);

        const postContent = document.createElement("p");
        postContent.textContent = post.content;

        const actionRow = document.createElement("div");
        actionRow.className = "post-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-button";
        editButton.dataset.action = "edit";
        editButton.dataset.id = post.id;
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = post.id;
        deleteButton.textContent = "Delete";

        actionRow.appendChild(editButton);
        actionRow.appendChild(deleteButton);

        postCard.appendChild(postTitle);
        postCard.appendChild(postTimestamp);
        postCard.appendChild(postContent);
        postCard.appendChild(actionRow);
        postsContainer.appendChild(postCard);
    });
}

function resetFormState() {
    editingPostId = null;
    postForm.reset();
    formHeading.textContent = "Create a New Post";
    submitButton.textContent = "Add Post";
}

function validateInputs(title, content) {
    if (!title && !content) {
        return "Please enter a post title and post content.";
    }

    if (!title) {
        return "Please enter a post title.";
    }

    if (!content) {
        return "Please enter post content.";
    }

    return "";
}

postForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const validationMessage = validateInputs(title, content);

    if (validationMessage) {
        errorMessage.textContent = validationMessage;
        return;
    }

    if (editingPostId) {
        posts = posts.map((post) => {
            if (post.id === editingPostId) {
                return {
                    ...post,
                    title,
                    content,
                    timestamp: new Date().toISOString(),
                };
            }

            return post;
        });
    } else {
        const newPost = {
            id: Date.now().toString(),
            title,
            content,
            timestamp: new Date().toISOString(),
        };

        posts.unshift(newPost);
    }

    savePosts();
    renderPosts();
    errorMessage.textContent = "";
    resetFormState();
});

postsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const postId = button.dataset.id;
    const action = button.dataset.action;
    const selectedPost = posts.find((post) => post.id === postId);

    if (!selectedPost) {
        return;
    }

    if (action === "delete") {
        posts = posts.filter((post) => post.id !== postId);
        savePosts();
        renderPosts();
        errorMessage.textContent = "";

        if (editingPostId === postId) {
            resetFormState();
        }
    }

    if (action === "edit") {
        editingPostId = postId;
        titleInput.value = selectedPost.title;
        contentInput.value = selectedPost.content;
        formHeading.textContent = "Edit Post";
        submitButton.textContent = "Update Post";
        errorMessage.textContent = "Editing selected post.";
        titleInput.focus();
    }
});

loadPosts();
renderPosts();
