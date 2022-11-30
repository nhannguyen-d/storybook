// import React from 'react'
// import { addons, types } from '@storybook/addons'
// import { useParameter } from '@storybook/api'
// import { DocsPageWrapper, AddonPanel, Description } from '@storybook/components'
// import './changelog.css'

// const CHANGELOG = 'changelog'

// export const Changelog = (): JSX.Element => {
//   const value = useParameter<string>(CHANGELOG, '')
//   const item = value ? value : 'No changelog defined'

//   return (
//     <div className="change-log-content">
//       <Description markdown={item} />
//     </div>
//   )
// }

// addons.register(CHANGELOG, () => {
//   addons.add(CHANGELOG, {
//     type: types.TAB,
//     title: 'Changelog',
//     route: ({ storyId, refId }) => (refId ? `/changelog/${refId}_${storyId}` : `/changelog/${storyId}`),
//     match: ({ viewMode }) => viewMode === CHANGELOG,
//     render: ({ key, active }) => (
//       <AddonPanel
//         key={key}
//         active={!!active}
//       >
//         <DocsPageWrapper>
//           <Changelog />
//         </DocsPageWrapper>
//       </AddonPanel>
//     ),
//   })
// })
