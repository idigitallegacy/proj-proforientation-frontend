import {useGame} from "../../../contexts/GameContext.tsx";
import NotAuthorized from "../../not-authorized/not-authorized.tsx";
import {GameStep} from "../../../types/game-step.enum.ts";
import GameActionIdea from "./idea/GameActionIdea.tsx";
import {useCallback} from "react";
import GameImplementation from "./implementation/GameImplementation.tsx";
import GameTesting from "./testing/GameTesting.tsx";
import FixedScreen from "./fixed-screen/FixedScreen.tsx";
import CodeReview from "./code-review/CodeReview.tsx";
import GameFinished from "./finished/GameFinished.tsx";

export default function GameAction() {
    const game = useGame();

    const displayedContent = useCallback(() => {
        if (!game?.user || !game?.progress) {
            return <NotAuthorized />
        }

        switch (game.progress.gameStep) {
            case GameStep.ChallengeAccepted:
                return <GameActionIdea />;

            case GameStep.CodeWritten:
                return <GameImplementation />;

            case GameStep.Testing:
                return <GameTesting />

            case GameStep.CodeFixed:
                return <FixedScreen />

            case GameStep.CodeReview:
                return <CodeReview />

            case GameStep.Finished:
                return <GameFinished />

            default:
                return null;
        }
    }, [game])

    return displayedContent();
}