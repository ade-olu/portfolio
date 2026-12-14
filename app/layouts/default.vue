<template>
  <div class="flex min-h-svh flex-col overflow-x-clip">
    <LayoutNavbar />
    <div class="flex-1">
      <slot />
    </div>
    <LayoutFooter />
  </div>
</template>
