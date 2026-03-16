<template>
    <div class="feedback">
        <h1>Feedback Page</h1>

        <div class="feedback-list-section">
            <h2>Feedback List</h2>
            <div class="feedback-grid">
                <div v-for="feedback in feedbacks" :key="feedback.id" class="feedback-card">
                    <h3>{{ feedback.name }}</h3>
                    <p>"{{ feedback.content }}"</p>
                </div>
            </div>
        </div>

        <div class="feedback-submit-section">
            <h2>It only takes a few minutes to submit your feedback. Let us know your thoughts by filling out the form
                below.</h2>
            <form @submit.prevent="submitFeedback">
                <input v-model="userName" placeholder="Enter your name" required />
                <textarea v-model="feedbackContent" placeholder="Enter your feedback" required></textarea>
                <button type="submit">Submit</button>
            </form>
            <br>
            <h2>Additional Information</h2>
            <p>Thank you for taking the time to provide us with your feedback. Your opinions are valuable to us!</p>
            <p>If you have any questions or need further assistance, please contact our support team.</p>
        </div>
    </div>
</template>

<script>
import { db, collection, getDocs, addDoc } from '../firebase';

export default {
    name: 'UserFeedbackPage',
    data() {
        return {
            feedbacks: [],
            feedbackContent: '',
            userName: ''
        };
    },
    async created() {
        await this.fetchFeedbacks();
    },
    methods: {
        async fetchFeedbacks() {
            try {
                const querySnapshot = await getDocs(collection(db, 'feedbacks'));
                this.feedbacks = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
            } catch (error) {
                console.error("Error fetching feedbacks: ", error);
            }
        },
        async submitFeedback() {
            if (this.feedbackContent.trim() && this.userName.trim()) {
                try {
                    await addDoc(collection(db, 'feedbacks'), {
                        name: this.userName,
                        content: this.feedbackContent,
                        createdAt: new Date()
                    });
                    this.feedbackContent = '';
                    this.userName = '';
                    alert('Feedback submitted successfully!');
                    await this.fetchFeedbacks();
                } catch (error) {
                    console.error("Error submitting feedback: ", error);
                }
            } else {
                alert('Please fill in both fields.');
            }
        }
    }
};
</script>

<style scoped>
.feedback {
    background-image: url('../assets/background6.png');
    background-size: cover;
    background-position: center;
    min-height: 200vh;
}
h1 {
    text-align: center;
    margin-bottom: 20px;
}

.feedback-list-section,
.feedback-submit-section {
    margin: 20px auto;
    padding: 20px;
    border-radius: 8px;
    background-color: #f9f9f9;
    border: 1px solid #ddd;
    max-width: 800px;
}

.feedback-list-section {
    background-color: goldenrod;
    border-bottom: 2px solid #ccc;
}

.feedback-submit-section {
    border-top: 2px solid #ccc;
}

form {
    display: flex;
    flex-direction: column;
}

input,
textarea {
    margin-bottom: 10px;
    padding: 10px;
    font-size: 16px;
    border: 1px solid #ddd;
    border-radius: 4px;
}

button {
    padding: 10px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

button:hover {
    background-color: #0056b3;
}

.feedback-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 10px;
}

.feedback-card {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    background-color: #fff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>