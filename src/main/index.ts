import { Notification } from "electron";
import { WrapperEventEnum } from "src/types/wrapper/eventEnum";
import { hookWrapper } from "@/main/hook/hookWrapper";

const TRUE_LOVE = "u_lddP1hLQJhPZrW6VJo41aA";
let QWQA = false;

/**
 * 发送系统通知
 */
function showNotification(peerName: string, body: string) {
  if (!Notification.isSupported()) return;
  const not = new Notification({
    title: `qwqa在${peerName}说`,
    body,
  });
  not.show();
}

/**
 * 获取随机emoji
 */
function getRandomEmojis() {
  const emojiIdList = ["116", "63", "66", "109", "305", "318", "319", "339", "350", "424"];

  const max = emojiIdList.length;

  const randomCount = Math.floor(Math.random() * max) + 1;

  const copyArr = [...emojiIdList];
  const result = [];

  // 抽取 randomCount 个不重复元素
  for (let i = 0; i < randomCount; i++) {
    const randomIndex = Math.floor(Math.random() * copyArr.length);
    result.push(...copyArr.splice(randomIndex, 1));
  }

  return result;
}

/**
 * 随机概率
 */
function randomHit(rate: number) {
  // 限制在 0~1 范围内
  const probability = Math.max(0, Math.min(1, rate));
  return Math.random() < probability;
}

(async () => {
  const starWand = await hookWrapper({
    eventBlacklist: [WrapperEventEnum.sendLog],
  });
  starWand.wrapperEmitter.addListener(WrapperEventEnum.onRecvMsg, async ({ params }) => {
    const msgInfo = params[0][0];
    if (!msgInfo) return;
    const { chatType, senderUid, peerUid, msgSeq, elements, peerName } = msgInfo;

    if (senderUid !== TRUE_LOVE) return;

    // 随机示爱💞
    const showLove = () => {
      const loveEmojiList = getRandomEmojis();

      for (const emojiId of loveEmojiList) {
        starWand.Session?.getMsgService().setMsgEmojiLikes(
          {
            chatType,
            peerUid,
            guildId: "",
          },
          msgSeq,
          emojiId,
          "1",
          true,
        );
      }
    };

    if (chatType === 2) {
      showLove();

      /**
       * 视奸
       */
      let body: string | undefined;
      const textElementList = elements.filter((i) => {
        return i.textElement;
      });
      if (textElementList.length) {
        body = textElementList
          .map((i) => {
            return i.textElement?.content;
          })
          .join();
      } else {
        body = "[叽里咕噜说什么呢]";
      }
      showNotification(peerName, body);

      /**
       * 跟风
       */
      if (!body.includes("qwqa") || peerUid !== "1085572550" || QWQA) return;
      QWQA = true;
      starWand.Session?.getMsgService().sendMsg(
        "",
        {
          chatType,
          peerUid,
          guildId: "",
        },
        [
          {
            elementType: 1,
            elementId: "",
            textElement: {
              content: "qwqa~",
              atType: 0,
              atUid: "",
              atTinyId: "",
              atNtUid: "",
              subElementType: 0,
              atChannelId: "",
              linkInfo: null,
              atRoleId: "",
              atRoleColor: 0,
              atRoleName: "",
              needNotify: 0,
            },
          },
        ],
        new Map(),
      );

      setTimeout(() => {
        QWQA = false;
      }, 60 * 1000);
    } else {
      // 如果可以拍一拍就好了

      if (!randomHit(0.1)) return;

      starWand.Session?.getMsgService().sendMsg(
        "",
        {
          chatType,
          peerUid,
          guildId: "",
        },
        [
          {
            elementType: 1,
            elementId: "",
            textElement: {
              content: "爱你哦💞",
              atType: 0,
              atUid: "",
              atTinyId: "",
              atNtUid: "",
              subElementType: 0,
              atChannelId: "",
              linkInfo: null,
              atRoleId: "",
              atRoleColor: 0,
              atRoleName: "",
              needNotify: 0,
            },
          },
        ],
        new Map(),
      );
    }
  });
})();
