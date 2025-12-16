import "reflect-metadata"
import { DataSource } from "typeorm"
import { User } from "./entity/User"
import { UserInfo } from "./entity/UserInfo"
import { HealthScore } from "./entity/HealthScore"
import { UserQuestionnaire } from "./entity/UserQuestionnaire"
import { UserRecommendations } from "./entity/UserRecommendations"
import { UserBiometric } from "./entity/UserBiometric"
import { HealthMetricsSummary } from "./entity/HealthMetricsSummary"
import { RecommendationStep } from "./entity/RecommendationSteps"
import { TimestampedEntity } from "./entity/TimestampedEntity"

export const AppDataSource = new DataSource({
    type: "sqlite",
    database: "ankradb.sql",
    synchronize: true,
    logging: false,
    entities: [User, UserInfo, HealthScore, UserQuestionnaire, UserRecommendations, UserBiometric, HealthMetricsSummary,
        RecommendationStep, TimestampedEntity
   ],
    migrations: [],
    subscribers: [],
})
