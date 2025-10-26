import KafkaConsumer from "../../../../shared/kafka/consumer";
import logger from "../../config/logger";
import productService from "../../services/productService";

export const orderCreationConsumer = async () => {
  await KafkaConsumer({
    groupId: "order-service-group", topic: "ORDER_CREATED", handleMessage: async (products) => {
      try {
        await productService.reduceStockOnOrderCreated(products.productIds);
        logger.info('Stock updated successfully for order');
      } catch (error) {
        logger.error(`Failed to process USER_DELETED for userId ${products.productIds}: ${error}`);
        throw error;
      }
    }
  })
}