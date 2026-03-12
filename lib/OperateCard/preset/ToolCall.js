function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
import { OperateCard, useProviderContext } from "../..";
import { SparkCopyLine, SparkLoadingLine, SparkToolLine, SparkTrueLine } from '@agentscope-ai/icons';
import { CodeBlock, CollapsePanel, IconButton } from '@agentscope-ai/design';
import { copy } from "../../Util/copy";
import { useRef, useState } from 'react';
import { jsx as _jsx } from "react/jsx-runtime";
import { jsxs as _jsxs } from "react/jsx-runtime";
function Block(props) {
  var _useProviderContext = useProviderContext(),
    getPrefixCls = _useProviderContext.getPrefixCls;
  var prefixCls = getPrefixCls('operate-card');
  var contentString = typeof props.content === 'string' ? props.content : JSON.stringify(props.content);
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    copied = _useState2[0],
    setCopied = _useState2[1];
  var timer = useRef(null);
  return /*#__PURE__*/_jsx("div", {
    className: "".concat(prefixCls, "-tool-call-block"),
    children: /*#__PURE__*/_jsx(CollapsePanel, {
      title: props.title
      // collapsedHeight={100}
      // expandOnPanelClick={true}
      ,
      extra: /*#__PURE__*/_jsx(IconButton, {
        size: "small",
        style: {
          marginRight: '-6px'
        },
        icon: copied ? /*#__PURE__*/_jsx(SparkTrueLine, {}) : /*#__PURE__*/_jsx(SparkCopyLine, {}),
        bordered: false,
        onClick: function onClick() {
          copy(contentString).then(function () {
            clearTimeout(timer.current);
            setCopied(true);
            timer.current = setTimeout(function () {
              setCopied(false);
            }, 2000);
          }).catch(function () {
            console.warn('Copy failed');
          });
        }
      }),
      children: /*#__PURE__*/_jsx(CodeBlock, {
        language: 'json',
        value: contentString,
        readOnly: true
      })
    })
  });
}
export default function (props) {
  var _props$title = props.title,
    title = _props$title === void 0 ? 'Call Tool' : _props$title,
    subTitle = props.subTitle,
    _props$defaultOpen = props.defaultOpen,
    defaultOpen = _props$defaultOpen === void 0 ? true : _props$defaultOpen,
    _props$loading = props.loading,
    loading = _props$loading === void 0 ? false : _props$loading;
  return /*#__PURE__*/_jsx(OperateCard, {
    header: {
      icon: loading ? /*#__PURE__*/_jsx(SparkLoadingLine, {
        spin: true
      }) : /*#__PURE__*/_jsx(SparkToolLine, {}),
      title: title,
      description: subTitle
    },
    body: {
      defaultOpen: defaultOpen,
      children: /*#__PURE__*/_jsxs(OperateCard.LineBody, {
        children: [/*#__PURE__*/_jsx(Block, {
          title: "Input",
          content: props.input
        }), /*#__PURE__*/_jsx(Block, {
          title: "Output",
          content: props.output
        })]
      })
    }
  });
}