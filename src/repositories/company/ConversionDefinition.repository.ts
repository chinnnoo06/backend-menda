import { CreationAttributes, Transaction } from "sequelize"
import ConversionDefinition from "../../models/company/ConversionDefinition"

export class ConversionDefinitionRepository {

    static async bulkCreate(data: CreationAttributes<ConversionDefinition>[], transaction?: Transaction) {
        return ConversionDefinition.bulkCreate(data, { transaction })
    }

}
