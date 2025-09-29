import { orderCreationConsumer } from "./orderEvent";

const startAllConsumers = async () => {
  try {
    await orderCreationConsumer();
    console.log('All Kafka consumers are running');

  } catch (error) {
    console.log("error starting consumers", error)
  }

};

export default startAllConsumers