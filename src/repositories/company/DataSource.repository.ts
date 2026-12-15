import { CreationAttributes, Transaction } from "sequelize"
import DataSource from "../../models/company/DataSource"

export class DataSourceRepository {

    static async bulkCreate(data: CreationAttributes<DataSource>[], transaction?: Transaction) {
        return DataSource.bulkCreate(data, { transaction })
    }

}
