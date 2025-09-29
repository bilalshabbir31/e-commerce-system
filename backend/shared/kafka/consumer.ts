import { createConsumer } from "./client";

interface IConsumer {
  groupId: string,
  topic: string,
  handleMessage: (message: any) => Promise<void>;
}

const kafkaConsumer = async ({ groupId, topic, handleMessage }: IConsumer) => {
  const consumer = createConsumer(groupId);

  try {
    await consumer.connect();
    await consumer.subscribe({ topic, fromBeginning: false });

    await consumer.run({
      eachMessage: async ({ message }) => {
        try {
          const payload = message.value?.toString();
          if (!payload) {
            console.warn('Received empty message');
            return;
          }
          const parsedMessage = JSON.parse(payload);
          await handleMessage(parsedMessage);
        } catch (error) {
          console.error(`Error processing message from topic ${topic}:`, error);
        }
      }
    });

    console.log(`Consumer running on topic: ${topic}`);
  } catch (error) {
    console.error(`Failed to start consumer for topic ${topic}:`, error);
    process.exit(1);
  }
}

export default kafkaConsumer;