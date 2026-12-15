import { CreationAttributes, Transaction } from "sequelize"
import SiteSection from "../../models/company/SiteSection"

export class SiteSectionRepository {

    static async bulkCreate(data: CreationAttributes<SiteSection>[], transaction?: Transaction) {
        return SiteSection.bulkCreate(data, { transaction })
    }

}
