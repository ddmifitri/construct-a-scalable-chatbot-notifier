class ScalableChatbotNotifier {
  constructor(notifyThreshold, notifyInterval) {
    this.notifyThreshold = notifyThreshold;
    this.notifyInterval = notifyInterval;
    this.messageQueue = [];
    this.notifying = false;
    this.timeoutId = null;
  }

  async notify(message) {
    this.messageQueue.push(message);
    if (!this.notifying) {
      this.notifying = true;
      await this.processQueue();
    }
  }

  async processQueue() {
    if (this.messageQueue.length >= this.notifyThreshold) {
      const messages = this.messageQueue.splice(0, this.notifyThreshold);
      await this.sendNotification(messages);
      this.notifying = false;
      this.timeoutId = setTimeout(() => {
        this.processQueue();
      }, this.notifyInterval);
    } else {
      this.notifying = false;
      this.timeoutId = setTimeout(() => {
        this.processQueue();
      }, this.notifyInterval);
    }
  }

  async sendNotification(messages) {
    // Implement your notification logic here
    console.log(`Sending notification with ${messages.length} messages`);
  }

  cancelNotification() {
    clearTimeout(this.timeoutId);
    this.timeoutId = null;
    this.notifying = false;
  }
}

const notifier = new ScalableChatbotNotifier(10, 5000); // 10 messages, 5 seconds

// Example usage
notifier.notify("Hello, world!");
notifier.notify("How are you?");
notifier.notify("This is a test message.");
// ...